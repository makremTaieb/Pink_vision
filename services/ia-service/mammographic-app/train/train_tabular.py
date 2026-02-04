import os, json
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score, confusion_matrix

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_CSV = os.path.join(BASE_DIR, "dataset", "breast_cancer_multifeature_wide.csv")

ART_DIR = os.path.join(BASE_DIR, "artifact")
W_DIR   = os.path.join(BASE_DIR, "weights")
os.makedirs(ART_DIR, exist_ok=True)
os.makedirs(W_DIR, exist_ok=True)

PREPROCESS_PATH = os.path.join(ART_DIR, "tabular_preprocess.joblib")
MODEL_PATH      = os.path.join(W_DIR, "tabular_model.pkl")
SCHEMA_PATH     = os.path.join(ART_DIR, "feature_schema.json")

def main():
    df = pd.read_csv(DATA_CSV)

    y = df["final_diagnosis"].astype(int)
    X = df.drop(columns=["patient_id", "final_diagnosis"], errors="ignore")

    cat_cols = [c for c in X.columns if c.startswith("stage_") or c.startswith("treatment_")]
    num_cols = [c for c in X.columns if c not in cat_cols]

    preprocess = ColumnTransformer(
        transformers=[
            ("num", Pipeline([("scaler", StandardScaler())]), num_cols),
            ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
        ],
        remainder="drop",
        sparse_threshold=0.0,
    )

    clf = LogisticRegression(
        max_iter=3000,
        class_weight="balanced",
        solver="lbfgs"
    )

    pipe = Pipeline([("prep", preprocess), ("clf", clf)])

    X_train, X_val, y_train, y_val = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    pipe.fit(X_train, y_train)

    proba = pipe.predict_proba(X_val)[:, 1]
    pred = (proba >= 0.5).astype(int)

    acc = accuracy_score(y_val, pred)
    auc = roc_auc_score(y_val, proba)

    print("=== TABULAR LogisticRegression ===")
    print(f"Accuracy: {acc:.4f}")
    print(f"ROC-AUC : {auc:.4f}")
    print("Confusion matrix:\n", confusion_matrix(y_val, pred))
    print("\nClassification report:\n", classification_report(y_val, pred, digits=4))

    joblib.dump(pipe.named_steps["prep"], PREPROCESS_PATH)
    joblib.dump(pipe.named_steps["clf"], MODEL_PATH)

    schema = {
        "feature_columns": list(X.columns),
        "categorical_columns": cat_cols,
        "numerical_columns": num_cols
    }
    with open(SCHEMA_PATH, "w", encoding="utf-8") as f:
        json.dump(schema, f, indent=2)

    print("\n✅ Saved:")
    print(" - preprocess ->", PREPROCESS_PATH)
    print(" - model      ->", MODEL_PATH)
    print(" - schema     ->", SCHEMA_PATH)

if __name__ == "__main__":
    main()
