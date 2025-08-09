import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
import pickle
import os

# Define file paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_FILE_PATH = os.path.join(BASE_DIR, 'cardio_data_processed.csv')
MODEL_FILE_PATH = os.path.join(BASE_DIR, 'heart_logistic_model.pkl')
PREPROCESSOR_FILE_PATH = os.path.join(BASE_DIR, 'heart_preprocessor.pkl')

# Load the dataset
try:
    df = pd.read_csv(CSV_FILE_PATH)
    print(f"Successfully loaded {CSV_FILE_PATH}")
except FileNotFoundError:
    print(f"Error: '{CSV_FILE_PATH}' not found. Make sure the file is in the backend directory.")
    exit()

# Define features (X) and target (y)
try:
    y = df['cardio']
    X = df.drop(['id', 'cardio', 'age', 'bp_category', 'bp_category_encoded'], axis=1)
    print("Features (X) and target (y) defined.")
    print("\n--- Features (X) Head ---")
    print(X.head())
    print("\n--- Columns in X ---")
    print(X.columns.tolist())
except KeyError as e:
    print(f"Error: Column {e} not found in the CSV. Please check the column names.")
    exit()

# Define numerical and categorical features
numerical_features = ['height', 'weight', 'ap_hi', 'ap_lo', 'age_years', 'bmi']
categorical_features = ['gender', 'cholesterol', 'gluc', 'smoke', 'alco', 'active']

# Check if all defined features are in X's columns
missing_numerical = [f for f in numerical_features if f not in X.columns]
missing_categorical = [f for f in categorical_features if f not in X.columns]

if missing_numerical:
    print(f"Error: Missing numerical features in X: {missing_numerical}")
    exit()
if missing_categorical:
    print(f"Error: Missing categorical features in X: {missing_categorical}")
    exit()

# Create preprocessor
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numerical_features),
        ('cat', OneHotEncoder(handle_unknown='ignore', drop='if_binary'), categorical_features)
    ],
    remainder='passthrough'
)
print("\n--- Preprocessor Created ---")

# Split Data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
print(f"\nShape of X_train: {X_train.shape}")
print(f"Shape of X_test: {X_test.shape}")

# Apply Preprocessing
X_train_processed = preprocessor.fit_transform(X_train)
X_test_processed = preprocessor.transform(X_test)
print(f"\nShape of X_train_processed: {X_train_processed.shape}")

# Train Logistic Regression Model
print("\n--- Training Logistic Regression Model ---")
log_reg = LogisticRegression(random_state=42, max_iter=1000)
log_reg.fit(X_train_processed, y_train)
print("Logistic Regression training complete.")

# Evaluate the model (optional, but good practice)
y_pred_log_reg = log_reg.predict(X_test_processed)
accuracy = accuracy_score(y_test, y_pred_log_reg)
print(f"\nAccuracy of Logistic Regression on test set: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred_log_reg))

# Save the trained model
with open(MODEL_FILE_PATH, 'wb') as f:
    pickle.dump(log_reg, f)
print(f"\nLogistic Regression model saved to {MODEL_FILE_PATH}")

# Save the preprocessor
with open(PREPROCESSOR_FILE_PATH, 'wb') as f:
    pickle.dump(preprocessor, f)
print(f"Preprocessor saved to {PREPROCESSOR_FILE_PATH}")

print("\n--- Model training and saving script finished ---") 