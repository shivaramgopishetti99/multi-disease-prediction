import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import pickle
import os

# Define file paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_FILE_PATH = os.path.join(BASE_DIR, 'diabetes.csv')
MODEL_FILE_PATH = os.path.join(BASE_DIR, 'diabetes_random_forest_model.pkl')
PREPROCESSOR_FILE_PATH = os.path.join(BASE_DIR, 'diabetes_preprocessor.pkl')

# Load the dataset
try:
    df = pd.read_csv(CSV_FILE_PATH)
    print(f"Successfully loaded {CSV_FILE_PATH}")
except FileNotFoundError:
    print(f"Error: '{CSV_FILE_PATH}' not found. Make sure the file is in the current directory.")
    exit()

print("\n--- Original Data Shape ---")
print(df.shape)
print(df.head())

# Outlier removal (replicating notebook logic)
# Note: Applying outlier removal before split, as in the notebook.
# For a production system, outlier treatment might need more sophisticated handling,
# especially for new incoming data at prediction time.
Q1 = df.quantile(0.25)
Q3 = df.quantile(0.75)
IQR = Q3 - Q1

df_out = df[~((df < (Q1 - 1.5 * IQR)) | (df > (Q3 + 1.5 * IQR))).any(axis=1)]
print("\n--- Data Shape After Outlier Removal ---")
print(df_out.shape)
if df_out.empty:
    print("Error: All data removed by outlier detection. Check your data or outlier thresholds.")
    exit()
print(df_out.head())

# Define features (X) and target (y)
try:
    X = df_out.drop(columns=['Outcome'])
    y = df_out['Outcome']
    print("\n--- Features (X) and Target (y) Defined ---")
    print("Features used:", X.columns.tolist())
except KeyError as e:
    print(f"Error: Column {e} not found. This shouldn't happen if 'Outcome' exists and df_out is not empty.")
    exit()
except Exception as e:
    print(f"An error occurred defining X and y: {e}")
    exit()

# Split Data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
print(f"\nShape of X_train: {X_train.shape}, Shape of X_test: {X_test.shape}")

# Apply Preprocessing (StandardScaler)
# Initialize and fit scaler on training data only
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test) # Transform test data using the fitted scaler

print("\n--- Data Scaled ---")

# Train Random Forest Model (as identified in the notebook)
print("\n--- Training Random Forest Model ---")
rf_clf = RandomForestClassifier(random_state=42) # Using default parameters as in notebook initially
rf_clf.fit(X_train_scaled, y_train)
print("Random Forest training complete.")

# Evaluate the model
y_pred_rf = rf_clf.predict(X_test_scaled)
accuracy_rf = accuracy_score(y_test, y_pred_rf)
print(f"\nAccuracy of Random Forest on test set: {accuracy_rf:.4f}")
print("\nClassification Report (Random Forest):")
print(classification_report(y_test, y_pred_rf))

# Save the trained model
with open(MODEL_FILE_PATH, 'wb') as f:
    pickle.dump(rf_clf, f)
print(f"\nRandom Forest model saved to {MODEL_FILE_PATH}")

# Save the preprocessor (scaler)
with open(PREPROCESSOR_FILE_PATH, 'wb') as f:
    pickle.dump(scaler, f)
print(f"Preprocessor (StandardScaler) saved to {PREPROCESSOR_FILE_PATH}")

print("\n--- Diabetes model training and saving script finished ---") 