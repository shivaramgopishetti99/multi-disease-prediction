import React, { useState } from 'react';
import './DiabeticsForm.css';

const DiabeticsForm = () => {
  const initialFormData = {
    Pregnancies: '', Glucose: '', BloodPressure: '', SkinThickness: '',
    Insulin: '', BMI: '', DiabetesPedigreeFunction: '', Age: ''
  };
  const [formData, setFormData] = useState(initialFormData);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setError('');
    setPredictionResult(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setPredictionResult(null);

    // Validate that all fields are filled
    for (const key in formData) {
      if (formData[key] === '' || formData[key] === null) {
        setError(`Please fill in all fields. ${key} is missing.`);
        setIsLoading(false);
        return;
      }
    }

    try {
      const response = await fetch('/api/predict/diabetes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `HTTP error! Status: ${response.status}`);
      }
      setPredictionResult(data);
    } catch (err) {
      setError(err.message || 'Failed to get prediction. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <div className="form-container">
      <div className="diabetes-form-wrapper">
        <h2>Diabetes Prediction Form</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-columns">
            <div className="form-column">
              <div className="form-group">
                <label htmlFor="Pregnancies">Pregnancies:</label>
                <input type="number" name="Pregnancies" id="Pregnancies" value={formData.Pregnancies} onChange={handleChange} placeholder="e.g., 0-17" required />
              </div>
              <div className="form-group">
                <label htmlFor="Glucose">Glucose:</label>
                <input type="number" name="Glucose" id="Glucose" value={formData.Glucose} onChange={handleChange} placeholder="Plasma glucose concentration (0-199 mg/dL)" required />
              </div>
              <div className="form-group">
                <label htmlFor="BloodPressure">Blood Pressure (mm Hg):</label>
                <input type="number" name="BloodPressure" id="BloodPressure" value={formData.BloodPressure} onChange={handleChange} placeholder="Diastolic (0-122)" required />
              </div>
              <div className="form-group">
                <label htmlFor="SkinThickness">Skin Thickness (mm):</label>
                <input type="number" name="SkinThickness" id="SkinThickness" value={formData.SkinThickness} onChange={handleChange} placeholder="Triceps skin fold (0-99)" required />
              </div>
            </div>

            <div className="form-column">
              <div className="form-group">
                <label htmlFor="Insulin">Insulin (mu U/ml):</label>
                <input type="number" name="Insulin" id="Insulin" value={formData.Insulin} onChange={handleChange} placeholder="2-hour serum insulin (0-846)" required />
              </div>
              <div className="form-group">
                <label htmlFor="BMI">BMI (kg/m²):</label>
                <input type="number" step="0.1" name="BMI" id="BMI" value={formData.BMI} onChange={handleChange} placeholder="Body mass index (0-67.1)" required />
              </div>
              <div className="form-group">
                <label htmlFor="DiabetesPedigreeFunction">Diabetes Pedigree Function:</label>
                <input type="number" step="0.001" name="DiabetesPedigreeFunction" id="DiabetesPedigreeFunction" value={formData.DiabetesPedigreeFunction} onChange={handleChange} placeholder="e.g., 0.078-2.42" required />
              </div>
              <div className="form-group">
                <label htmlFor="Age">Age (Years):</label>
                <input type="number" name="Age" id="Age" value={formData.Age} onChange={handleChange} placeholder="e.g., 21-81" required />
              </div>
            </div>
          </div>
          <button type="submit" className="btn-submit" disabled={isLoading} style={{ marginTop: '20px' }}>
            {isLoading ? 'Predicting...' : 'Predict Diabetes'}
          </button>
        </form>

        {isLoading && <p className="loading-message">Loading results...</p>}

        {predictionResult && (
          <div className="prediction-result-container">
            <h3>Prediction Result:</h3>
            <p><strong>Likelihood of Diabetes:</strong> {predictionResult.prediction === 1 ? 'Positive' : 'Negative'}</p>
            <p><strong>Probability (No Diabetes):</strong> {(predictionResult.probability_no_diabetes * 100).toFixed(2)}%</p>
            <p><strong>Probability (Diabetes):</strong> {(predictionResult.probability_diabetes * 100).toFixed(2)}%</p>
            <p className="disclaimer">This prediction is based on a statistical model and is not a substitute for professional medical advice.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiabeticsForm;