import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, OrdinalEncoder
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import pickle
import os

# Define file paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_FILE_PATH = os.path.join(BASE_DIR, 'Covid Dataset.csv')
MODEL_FILE_PATH = os.path.join(BASE_DIR, 'covid_random_forest_model.pkl')
PREPROCESSOR_FILE_PATH = os.path.join(BASE_DIR, 'covid_preprocessor.pkl')

# Load the dataset
try:
    df = pd.read_csv(CSV_FILE_PATH)
    print(f"Successfully loaded {CSV_FILE_PATH}")
except FileNotFoundError:
    print(f"Error: '{CSV_FILE_PATH}' not found. Make sure the file is in the current directory.")
    exit()

# Correct column names with trailing spaces
df.rename(columns={
    'Fatigue ': 'Fatigue',
    'Gastrointestinal ': 'Gastrointestinal'
}, inplace=True)

print("\\n--- Original Data Shape (after column name correction) ---")
print(df.shape)
print("Columns:", df.columns.tolist())

# Define features (X) and target (y)
feature_columns = [
    'Breathing Problem', 'Fever', 'Dry Cough', 'Sore throat',
    'Running Nose', 'Asthma', 'Chronic Lung Disease', 'Headache',
    'Heart Disease', 'Diabetes', 'Hyper Tension', 'Fatigue',
    'Gastrointestinal', 'Abroad travel', 'Contact with COVID Patient',
    'Attended Large Gathering', 'Visited Public Exposed Places',
    'Family working in Public Exposed Places', 'Wearing Masks',
    'Sanitization from Market'
]
target_column = 'COVID-19'

X = df[feature_columns]
y = df[target_column]

# Preprocessing
# 1. Encode target variable
target_encoder = LabelEncoder()
y_encoded = target_encoder.fit_transform(y)
print(f"Target variable '{target_column}' encoded. Unique values: {np.unique(y_encoded)}")

# 2. Encode feature columns using OrdinalEncoder within ColumnTransformer
# OrdinalEncoder will handle all specified categorical columns
# It converts based on the order of appearance (e.g., if 'No' appears before 'Yes', 'No' might be 0 and 'Yes' 1)
# For binary 'Yes'/'No', this is usually fine. We can specify categories if explicit mapping is needed.
# Let's assume for now that 'No' will be 0 and 'Yes' will be 1 for all features if 'No' is encountered first
# or if we specify categories = [['No', 'Yes']] for each.
# To ensure 'No'=0 and 'Yes'=1 consistently, we can define categories for OrdinalEncoder.

categories_for_ordinal = [['No', 'Yes'] for _ in feature_columns]

preprocessor = ColumnTransformer(
    transformers=[
        ('ord_encoder', OrdinalEncoder(categories=categories_for_ordinal, handle_unknown='use_encoded_value', unknown_value=-1), feature_columns)
    ],
    remainder='passthrough' 
)

print("\\n--- Preprocessor Created (ColumnTransformer with OrdinalEncoder) ---")

# Fit the preprocessor on X and transform X
X_processed = preprocessor.fit_transform(X)

print("\\n--- Data Processed (Ordinal Encoded Features) ---")
print("Shape of X_processed:", X_processed.shape)
# Verify a sample of transformed data to ensure encoding is as expected (0s and 1s)
print("Sample of X_processed (first 5 rows):\\n", X_processed[:5])

# Split Data (using encoded X and y)
X_train, X_test, y_train, y_test = train_test_split(
    X_processed, y_encoded, test_size=0.2, random_state=0 # As per notebook
)
print(f"\\nShape of X_train: {X_train.shape}, Shape of X_test: {X_test.shape}")

# Train Random Forest Model
print("\\n--- Training Random Forest Model ---")
rf_clf = RandomForestClassifier(n_estimators=200, random_state=0)
rf_clf.fit(X_train, y_train)
print("Random Forest training complete.")

# Evaluate the model
y_pred_rf = rf_clf.predict(X_test)
accuracy_rf = accuracy_score(y_test, y_pred_rf)
print(f"\\nAccuracy of Random Forest on test set: {accuracy_rf:.4f}")
print("\\nClassification Report (Random Forest):")
print(classification_report(y_test, y_pred_rf))

# Save the trained model
with open(MODEL_FILE_PATH, 'wb') as f:
    pickle.dump(rf_clf, f)
print(f"\\nRandom Forest model saved to {MODEL_FILE_PATH}")

# Save the preprocessor (ColumnTransformer with fitted OrdinalEncoder)
with open(PREPROCESSOR_FILE_PATH, 'wb') as f:
    pickle.dump(preprocessor, f)
print(f"Preprocessor (ColumnTransformer with OrdinalEncoder) saved to {PREPROCESSOR_FILE_PATH}")

print("\\n--- COVID-19 model training and saving script finished ---") 