from pydantic import BaseModel, Field

class PredictResponse(BaseModel):
    label: str = Field(..., examples=["BENIGN", "MALIGNANT"])
    probability: float = Field(..., ge=0.0, le=1.0)
    p_image: float = Field(..., ge=0.0, le=1.0)
    p_tabular: float = Field(..., ge=0.0, le=1.0)
    model_version: str
