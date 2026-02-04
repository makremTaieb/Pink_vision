import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

IMAGENET_MEAN = (0.485, 0.456, 0.406)
IMAGENET_STD  = (0.229, 0.224, 0.225)

class ImageModel:
    def __init__(self, weights_path: str, input_size: int = 224):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

        self.tfm = transforms.Compose([
            transforms.Lambda(lambda im: im.convert("RGB")),
            transforms.Resize((input_size, input_size)),
            transforms.ToTensor(),
            transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
        ])

        model = models.resnet18(weights=None)
        model.fc = nn.Linear(model.fc.in_features, 1)
        state = torch.load(weights_path, map_location="cpu")
        model.load_state_dict(state, strict=True)

        self.model = model.to(self.device).eval()

    @torch.inference_mode()
    def predict_proba(self, img: Image.Image) -> float:
        x = self.tfm(img).unsqueeze(0).to(self.device)
        logit = self.model(x)
        p = torch.sigmoid(logit).item()
        return float(p)
