import joblib
import pandas as pd

class TabularModel:
    def __init__(self, model_path: str, preprocess_path: str):
        self.model = joblib.load(model_path)
        self.preprocess = joblib.load(preprocess_path)

    def predict_proba(self, features: dict) -> float:
        df = pd.DataFrame([features])
        X = self.preprocess.transform(df)
        # LogisticRegression.predict_proba
        p = self.model.predict_proba(X)[0, 1]
        return float(p)
