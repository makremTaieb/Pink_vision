import os, random
import numpy as np
from PIL import Image

import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from torchvision import transforms, models

from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# =======================
# PATHS
# =======================
BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # mammographic-app/
IMG_ROOT = os.path.join(BASE_DIR, "dataset", "images")
BENIGN_DIR = os.path.join(IMG_ROOT, "Benign Masses")
MALIGN_DIR = os.path.join(IMG_ROOT, "Malignant Masses")

W_DIR = os.path.join(BASE_DIR, "weights")
os.makedirs(W_DIR, exist_ok=True)
WEIGHTS_PATH = os.path.join(W_DIR, "image_model.pt")

# =======================
# CONFIG (RTX 2050 friendly)
# =======================
SEED = 42
INPUT_SIZE = 224
BATCH_SIZE = 8          # si OOM -> 4
EPOCHS = 12
LR = 1e-4
NUM_WORKERS = 0
PIN_MEMORY = True

USE_AMP = True  # mixed precision pour économiser la VRAM

IMG_EXT = (".png", ".jpg", ".jpeg", ".bmp", ".tif", ".tiff")
IMAGENET_MEAN = (0.485, 0.456, 0.406)
IMAGENET_STD  = (0.229, 0.224, 0.225)

train_tfm = transforms.Compose([
    transforms.Lambda(lambda im: im.convert("RGB")),  # grayscale->RGB
    transforms.Resize((INPUT_SIZE, INPUT_SIZE)),
    transforms.RandomHorizontalFlip(0.5),
    transforms.RandomRotation(10),
    transforms.ToTensor(),
    transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
])

val_tfm = transforms.Compose([
    transforms.Lambda(lambda im: im.convert("RGB")),
    transforms.Resize((INPUT_SIZE, INPUT_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
])

def seed_everything(seed=42):
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.cuda.manual_seed_all(seed)

class MammoDataset(Dataset):
    def __init__(self, items, transform):
        self.items = items  # list[(path, label)]
        self.transform = transform

    def __len__(self):
        return len(self.items)

    def __getitem__(self, idx):
        path, y = self.items[idx]
        img = Image.open(path)
        img.load()
        x = self.transform(img)
        y = torch.tensor([float(y)], dtype=torch.float32)
        return x, y

def list_images(folder):
    return [
        os.path.join(folder, fn)
        for fn in os.listdir(folder)
        if fn.lower().endswith(IMG_EXT)
    ]

def build_items():
    benign = list_images(BENIGN_DIR)
    mal = list_images(MALIGN_DIR)
    if len(benign) == 0 or len(mal) == 0:
        raise ValueError("Images manquantes: vérifie Benign Masses et Malignant Masses.")
    items = [(p, 0) for p in benign] + [(p, 1) for p in mal]
    return items

def main():
    # ✅ Forcer CUDA (sinon on stop)
    if not torch.cuda.is_available():
        raise RuntimeError(
            "CUDA n'est pas disponible. Installe PyTorch CUDA et les drivers NVIDIA."
        )

    device = torch.device("cuda")
    print("✅ Using device:", device)
    print("GPU:", torch.cuda.get_device_name(0))

    seed_everything(SEED)

    items = build_items()
    y_labels = [y for _, y in items]

    train_idx, val_idx = train_test_split(
        np.arange(len(items)),
        test_size=0.2,
        random_state=SEED,
        stratify=y_labels,
    )

    train_items = [items[i] for i in train_idx]
    val_items   = [items[i] for i in val_idx]

    train_ds = MammoDataset(train_items, train_tfm)
    val_ds   = MammoDataset(val_items, val_tfm)

    train_loader = DataLoader(
        train_ds,
        batch_size=BATCH_SIZE,
        shuffle=True,
        num_workers=NUM_WORKERS,
        pin_memory=PIN_MEMORY,
    )
    val_loader = DataLoader(
        val_ds,
        batch_size=BATCH_SIZE,
        shuffle=False,
        num_workers=NUM_WORKERS,
        pin_memory=PIN_MEMORY,
    )

    # CNN: ResNet18 pretrained
    model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
    model.fc = nn.Linear(model.fc.in_features, 1)
    model = model.to(device)

    criterion = nn.BCEWithLogitsLoss()
    optimizer = torch.optim.AdamW(model.parameters(), lr=LR)

    scaler = torch.amp.GradScaler("cuda", enabled=USE_AMP)

    best_acc = 0.0

    for epoch in range(1, EPOCHS + 1):
        model.train()
        running = 0.0

        for x, y in train_loader:
            x = x.to(device, non_blocking=True)
            y = y.to(device, non_blocking=True)

            optimizer.zero_grad(set_to_none=True)

            with torch.amp.autocast("cuda", enabled=USE_AMP):
                logits = model(x)
                loss = criterion(logits, y)

            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()

            running += loss.item() * x.size(0)

        train_loss = running / len(train_loader.dataset)

        # Validation
        model.eval()
        probs, true = [], []

        with torch.no_grad():
            for x, y in val_loader:
                x = x.to(device, non_blocking=True)
                y = y.to(device, non_blocking=True)
                with torch.cuda.amp.autocast(enabled=USE_AMP):
                    logits = model(x)
                p = torch.sigmoid(logits).detach().cpu().numpy().reshape(-1)
                probs.extend(p.tolist())
                true.extend(y.detach().cpu().numpy().reshape(-1).tolist())

        pred = (np.array(probs) >= 0.5).astype(int)
        true = np.array(true).astype(int)

        acc = accuracy_score(true, pred)
        print(f"Epoch {epoch}/{EPOCHS} | train_loss={train_loss:.4f} | val_acc={acc:.4f}")

        if acc > best_acc:
            best_acc = acc
            torch.save(model.state_dict(), WEIGHTS_PATH)
            print("✅ Saved best ->", WEIGHTS_PATH)

    print("\n=== FINAL EVAL (best checkpoint) ===")
    state = torch.load(WEIGHTS_PATH, map_location="cpu")
    model.load_state_dict(state, strict=True)
    model.eval()

    probs, true = [], []
    with torch.no_grad():
        for x, y in val_loader:
            x = x.to(device, non_blocking=True)
            logits = model(x)
            p = torch.sigmoid(logits).detach().cpu().numpy().reshape(-1)
            probs.extend(p.tolist())
            true.extend(y.numpy().reshape(-1).tolist())

    pred = (np.array(probs) >= 0.5).astype(int)
    true = np.array(true).astype(int)

    print("Confusion matrix:\n", confusion_matrix(true, pred))
    print("\nClassification report:\n", classification_report(true, pred, digits=4))
    print("\nDone ✅")

if __name__ == "__main__":
    main()
