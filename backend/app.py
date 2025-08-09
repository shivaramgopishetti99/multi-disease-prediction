from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import pickle
import pandas as pd
import os # Added for path joining

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# In-memory user storage (replace with a database in production)
users = {}

# Define file paths for the model and preprocessor
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'heart_logistic_model.pkl')
PREPROCESSOR_PATH = os.path.join(BASE_DIR, 'heart_preprocessor.pkl')

# Load the model and preprocessor
try:
    with open(MODEL_PATH, 'rb') as f:
        model = pickle.load(f)
    print(f"Successfully loaded model from {MODEL_PATH}")
except FileNotFoundError:
    model = None
    print(f"Error: Model file not found at {MODEL_PATH}. Prediction endpoint will not work.")
except Exception as e:
    model = None
    print(f"Error loading model: {e}")

try:
    with open(PREPROCESSOR_PATH, 'rb') as f:
        preprocessor = pickle.load(f)
    print(f"Successfully loaded preprocessor from {PREPROCESSOR_PATH}")
except FileNotFoundError:
    preprocessor = None
    print(f"Error: Preprocessor file not found at {PREPROCESSOR_PATH}. Prediction endpoint will not work.")
except Exception as e:
    preprocessor = None
    print(f"Error loading preprocessor: {e}")

# --- Heart Disease Model Loading ---
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HEART_MODEL_PATH = os.path.join(BASE_DIR, 'heart_logistic_model.pkl')
HEART_PREPROCESSOR_PATH = os.path.join(BASE_DIR, 'heart_preprocessor.pkl')

heart_model = None
heart_preprocessor = None

try:
    with open(HEART_MODEL_PATH, 'rb') as f:
        heart_model = pickle.load(f)
    print(f"Successfully loaded heart disease model from {HEART_MODEL_PATH}")
except FileNotFoundError:
    print(f"Error: Heart disease model file not found at {HEART_MODEL_PATH}.")
except Exception as e:
    print(f"Error loading heart disease model: {e}")

try:
    with open(HEART_PREPROCESSOR_PATH, 'rb') as f:
        heart_preprocessor = pickle.load(f)
    print(f"Successfully loaded heart disease preprocessor from {HEART_PREPROCESSOR_PATH}")
except FileNotFoundError:
    print(f"Error: Heart disease preprocessor file not found at {HEART_PREPROCESSOR_PATH}.")
except Exception as e:
    print(f"Error loading heart disease preprocessor: {e}")

# --- Diabetes Model Loading ---
DIABETES_MODEL_DIR = os.path.join(BASE_DIR, 'Diabetes-Prediction')
DIABETES_MODEL_PATH = os.path.join(DIABETES_MODEL_DIR, 'diabetes_random_forest_model.pkl')
DIABETES_PREPROCESSOR_PATH = os.path.join(DIABETES_MODEL_DIR, 'diabetes_preprocessor.pkl')

diabetes_model = None
diabetes_preprocessor = None

try:
    with open(DIABETES_MODEL_PATH, 'rb') as f:
        diabetes_model = pickle.load(f)
    print(f"Successfully loaded diabetes model from {DIABETES_MODEL_PATH}")
except FileNotFoundError:
    print(f"Error: Diabetes model file not found at {DIABETES_MODEL_PATH}.")
except Exception as e:
    print(f"Error loading diabetes model: {e}")

try:
    with open(DIABETES_PREPROCESSOR_PATH, 'rb') as f:
        diabetes_preprocessor = pickle.load(f)
    print(f"Successfully loaded diabetes preprocessor from {DIABETES_PREPROCESSOR_PATH}")
except FileNotFoundError:
    print(f"Error: Diabetes preprocessor file not found at {DIABETES_PREPROCESSOR_PATH}.")
except Exception as e:
    print(f"Error loading diabetes preprocessor: {e}")

# --- COVID-19 Model Loading ---
COVID_MODEL_DIR = os.path.join(BASE_DIR, 'Covid-19-Prediction')
COVID_MODEL_PATH = os.path.join(COVID_MODEL_DIR, 'covid_random_forest_model.pkl')
COVID_PREPROCESSOR_PATH = os.path.join(COVID_MODEL_DIR, 'covid_preprocessor.pkl')

covid_model = None
covid_preprocessor = None

def load_pickle(path):
    try:
        with open(path, 'rb') as f:
            return pickle.load(f)
    except FileNotFoundError:
        print(f"Error: File not found at {path}.")
    except Exception as e:
        print(f"Error loading pickle from {path}: {e}")
    return None

heart_model = load_pickle(HEART_MODEL_PATH)
if heart_model: print(f"Successfully loaded heart disease model from {HEART_MODEL_PATH}")
heart_preprocessor = load_pickle(HEART_PREPROCESSOR_PATH)
if heart_preprocessor: print(f"Successfully loaded heart disease preprocessor from {HEART_PREPROCESSOR_PATH}")

diabetes_model = load_pickle(DIABETES_MODEL_PATH)
if diabetes_model: print(f"Successfully loaded diabetes model from {DIABETES_MODEL_PATH}")
diabetes_preprocessor = load_pickle(DIABETES_PREPROCESSOR_PATH)
if diabetes_preprocessor: print(f"Successfully loaded diabetes preprocessor from {DIABETES_PREPROCESSOR_PATH}")

covid_model = load_pickle(COVID_MODEL_PATH)
if covid_model: print(f"Successfully loaded COVID-19 model from {COVID_MODEL_PATH}")
covid_preprocessor = load_pickle(COVID_PREPROCESSOR_PATH)
if covid_preprocessor: print(f"Successfully loaded COVID-19 preprocessor from {COVID_PREPROCESSOR_PATH}")

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not all([username, email, password]):
        return jsonify({'success': False, 'message': 'All fields are required'}), 400

    if email in users:
        return jsonify({'success': False, 'message': 'Email already registered'}), 400

    # Hash the password before storing
    hashed_password = generate_password_hash(password)
    users[email] = {
        'username': username,
        'password': hashed_password
    }

    return jsonify({
        'success': True,
        'message': 'User registered successfully',
        'token': 'dummy_token'  # In production, use proper JWT tokens
    })

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not all([email, password]):
        return jsonify({'success': False, 'message': 'Email and password are required'}), 400

    user = users.get(email)
    if not user or not check_password_hash(user['password'], password):
        return jsonify({'success': False, 'message': 'Invalid email or password'}), 401

    return jsonify({
        'success': True,
        'message': 'Login successful',
        'token': 'dummy_token',  # In production, use proper JWT tokens
        'username': user['username']
    })

@app.route('/api/predict/heart', methods=['POST'])
def predict_heart_disease():
    if not heart_model or not heart_preprocessor:
        return jsonify({'success': False, 'message': 'Heart disease model or preprocessor not loaded. Check backend logs.'}), 500

    data = request.get_json()
    
    # Expected features based on the training script:
    # 'age_years', 'gender', 'height', 'weight', 'ap_hi', 'ap_lo', 
    # 'cholesterol', 'gluc', 'smoke', 'alco', 'active', 'bmi'
    # Order matters for the preprocessor
    
    try:
        # Create a DataFrame in the correct order and with correct types
        # Ensure all values are present and correctly typed (e.g., int, float)
        input_data = {
            'age_years': [int(data['age_years'])],
            'gender': [int(data['gender'])], # Assuming 1 for female, 2 for male as per typical dataset encoding
            'height': [int(data['height'])],
            'weight': [float(data['weight'])],
            'ap_hi': [int(data['ap_hi'])],
            'ap_lo': [int(data['ap_lo'])],
            'cholesterol': [int(data['cholesterol'])], # 1: normal, 2: above normal, 3: well above normal
            'gluc': [int(data['gluc'])],          # 1: normal, 2: above normal, 3: well above normal
            'smoke': [int(data['smoke'])],        # 0: no, 1: yes
            'alco': [int(data['alco'])],          # 0: no, 1: yes
            'active': [int(data['active'])],      # 0: no, 1: yes
            'bmi': [float(data['bmi'])] 
        }
        df_predict = pd.DataFrame.from_dict(input_data)
        
        # Preprocess the input data
        processed_input = heart_preprocessor.transform(df_predict)
        
        # Make prediction
        prediction = heart_model.predict(processed_input)
        probability = heart_model.predict_proba(processed_input)
        
        # Return the result
        return jsonify({
            'success': True,
            'prediction': int(prediction[0]), # 0 for no disease, 1 for disease
            'probability_no_disease': float(probability[0][0]),
            'probability_disease': float(probability[0][1])
        })
        
    except KeyError as e:
        return jsonify({'success': False, 'message': f'Missing input field for heart prediction: {str(e)}'}), 400
    except ValueError as e:
        return jsonify({'success': False, 'message': f'Invalid input value type for heart prediction: {str(e)}'}), 400
    except Exception as e:
        print(f"Error during heart disease prediction: {e}")
        return jsonify({'success': False, 'message': f'Error making heart disease prediction: {str(e)}'}), 500

@app.route('/api/predict/diabetes', methods=['POST'])
def predict_diabetes():
    if not diabetes_model or not diabetes_preprocessor:
        return jsonify({'success': False, 'message': 'Diabetes model or preprocessor not loaded. Check backend logs.'}), 500

    data = request.get_json()
    # Expected features: Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age
    # Order matters for the scaler and model
    try:
        input_features = [
            float(data['Pregnancies']),
            float(data['Glucose']),
            float(data['BloodPressure']),
            float(data['SkinThickness']),
            float(data['Insulin']),
            float(data['BMI']),
            float(data['DiabetesPedigreeFunction']),
            float(data['Age'])
        ]
        
        # Convert to DataFrame for the scaler
        # Column names must match what the scaler was trained on
        feature_names = ['Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI', 'DiabetesPedigreeFunction', 'Age']
        df_predict = pd.DataFrame([input_features], columns=feature_names)
        
        # Scale the input data
        scaled_input = diabetes_preprocessor.transform(df_predict)
        
        # Make prediction
        prediction = diabetes_model.predict(scaled_input)
        probability = diabetes_model.predict_proba(scaled_input)
        
        return jsonify({
            'success': True,
            'prediction': int(prediction[0]), # 0 for no diabetes, 1 for diabetes
            'probability_no_diabetes': float(probability[0][0]),
            'probability_diabetes': float(probability[0][1])
        })
        
    except KeyError as e:
        return jsonify({'success': False, 'message': f'Missing input field for diabetes prediction: {str(e)}'}), 400
    except ValueError as e:
        return jsonify({'success': False, 'message': f'Invalid input value type for diabetes prediction: {str(e)}'}), 400
    except Exception as e:
        print(f"Error during diabetes prediction: {e}")
        return jsonify({'success': False, 'message': f'Error making diabetes prediction: {str(e)}'}), 500

@app.route('/api/predict/covid', methods=['POST'])
def predict_covid():
    if not covid_model or not covid_preprocessor:
        return jsonify({'success': False, 'message': 'COVID-19 model or preprocessor not loaded. Check backend logs.'}), 500

    data = request.get_json()
    # Expected features as 'Yes'/'No' strings, matching training script
    feature_columns = [
        'Breathing Problem', 'Fever', 'Dry Cough', 'Sore throat',
        'Running Nose', 'Asthma', 'Chronic Lung Disease', 'Headache',
        'Heart Disease', 'Diabetes', 'Hyper Tension', 'Fatigue',
        'Gastrointestinal', 'Abroad travel', 'Contact with COVID Patient',
        'Attended Large Gathering', 'Visited Public Exposed Places',
        'Family working in Public Exposed Places', 'Wearing Masks',
        'Sanitization from Market'
    ]
    try:
        # Create a DataFrame with the input data in the correct order and column names
        # Input data should be a dictionary of {feature_name: ['Yes'/'No']}
        input_data_dict = {}
        for col in feature_columns:
            if col not in data:
                raise KeyError(f"Missing feature: {col}")
            input_data_dict[col] = [data[col]] # Must be list-like for DataFrame constructor
        
        df_predict = pd.DataFrame.from_dict(input_data_dict)
        
        # Preprocess using the loaded ColumnTransformer (with OrdinalEncoders)
        processed_input = covid_preprocessor.transform(df_predict)
        
        # Make prediction
        prediction = covid_model.predict(processed_input)
        probability = covid_model.predict_proba(processed_input)
        
        return jsonify({
            'success': True,
            'prediction': int(prediction[0]), # 0 for No COVID, 1 for COVID
            'probability_no_covid': float(probability[0][0]),
            'probability_covid': float(probability[0][1])
        })
        
    except KeyError as e:
        return jsonify({'success': False, 'message': f'Missing input field for COVID-19 prediction: {str(e)}'}), 400
    except ValueError as e: # Could be from OrdinalEncoder if it gets unexpected values not in ['No', 'Yes']
        return jsonify({'success': False, 'message': f'Invalid input value for COVID-19 prediction feature: {str(e)}'}), 400
    except Exception as e:
        print(f"Error during COVID-19 prediction: {e}")
        return jsonify({'success': False, 'message': f'Error making COVID-19 prediction: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
