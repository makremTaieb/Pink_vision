import json
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.utils import load_image_from_upload
from app.schemas import PredictResponse

from app.inference.image_model import ImageModel
from app.inference.tabular_model import TabularModel
from app.inference.fuse import fuse_probs

app = FastAPI(title="Mammographic AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

IMAGE_MODEL_PATH = "weights/image_model.pt"
TABULAR_MODEL_PATH = "weights/tabular_model.pkl"
TABULAR_PREPROCESS_PATH = "artifact/tabular_preprocess.joblib"

MODEL_VERSION = "mammographic-app-v1"
ALPHA = 0.6
THRESHOLD = 0.5

img_model = None
tab_model = None

@app.on_event("startup")
def startup():
    global img_model, tab_model
    img_model = ImageModel(IMAGE_MODEL_PATH, input_size=224)
    tab_model = TabularModel(TABULAR_MODEL_PATH, TABULAR_PREPROCESS_PATH)

@app.get("/health")
def health():
    return {
        "status": "ok",
        "image_loaded": img_model is not None,
        "tabular_loaded": tab_model is not None,
    }

@app.post("/v1/predict", response_model=PredictResponse)
async def predict(
    file: UploadFile = File(...),
    features_json: str = Form(...)
):
    if img_model is None or tab_model is None:
        raise HTTPException(status_code=503, detail="Models not loaded")

    raw = await file.read()
    try:
        img = load_image_from_upload(raw)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid image: {e}")

    try:
        features = json.loads(features_json)
        if not isinstance(features, dict):
            raise ValueError("features_json must be a JSON object")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid features_json: {e}")

    p_img = img_model.predict_proba(img)
    p_tab = tab_model.predict_proba(features)
    p_final = fuse_probs(p_img, p_tab, alpha=ALPHA)

    label = "MALIGNANT" if p_final >= THRESHOLD else "BENIGN"

    return PredictResponse(
        label=label,
        probability=p_final,
        p_image=p_img,
        p_tabular=p_tab,
        model_version=MODEL_VERSION
    )
