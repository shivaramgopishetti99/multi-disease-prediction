import React, { useState, useEffect } from 'react';
import './HeartPredictionPage.css'; // Updated CSS import

// Helper component for tooltips
const Tooltip = ({ text }) => (
  <div className="tooltip">
    <div className="tooltip-icon">?</div>
    <span className="tooltip-text">{text}</span>
  </div>
);

const HeartPredictionPage = () => {
  // === Form logic from HeartPredictionPage.js START ===
  const initialFormData = {
      age_years: '', gender: '1', height: '', weight: '',
      ap_hi: '', ap_lo: '', cholesterol: '1', gluc: '1',
      smoke: '0', alco: '0', active: '0', bmi: '',
  };
  const [formData, setFormData] = useState(initialFormData);
  const [bmi, setBmi] = useState('');
  const [useBmiCalculator, setUseBmiCalculator] = useState(true);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
      if (useBmiCalculator && formData.height && formData.weight) {
          const heightInMeters = parseFloat(formData.height) / 100;
          const weightInKg = parseFloat(formData.weight);
          if (heightInMeters > 0 && weightInKg > 0) {
              const calculatedBmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(2);
              setBmi(calculatedBmi);
              setFormData(prev => ({ ...prev, bmi: calculatedBmi }));
          } else {
              setBmi('');
          }
      } else if (!useBmiCalculator) {
          setBmi(formData.bmi);
      }
  }, [formData.height, formData.weight, useBmiCalculator, formData.bmi]);

  const handleChange = (e) => {
      const { name, value } = e.target;
      setError('');
      setPredictionResult(null);
      if (name === 'bmi' && useBmiCalculator) return;
      setFormData(prev => ({ ...prev, [name]: value }));
      if (name === 'bmi' && !useBmiCalculator) {
          setBmi(value);
      }
  };

  const handleBmiToggle = () => {
      setUseBmiCalculator(!useBmiCalculator);
      if (!useBmiCalculator) { 
          if (formData.height && formData.weight) {
              const heightInMeters = parseFloat(formData.height) / 100;
              const weightInKg = parseFloat(formData.weight);
              if (heightInMeters > 0 && weightInKg > 0) {
                  const calculatedBmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(2);
                  setBmi(calculatedBmi);
                  setFormData(prev => ({ ...prev, bmi: calculatedBmi })); 
              }
          }
      } 
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setError('');
      setPredictionResult(null);
      const payload = { ...formData, bmi: useBmiCalculator ? bmi : formData.bmi };
      for (const key in payload) {
          if (payload[key] === '' || payload[key] === null) {
              setError(`Please fill in all fields. ${key.replace('_', ' ')} is missing.`);
              setIsLoading(false);
              return;
          }
      }
      try {
          const response = await fetch('/api/predict/heart', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || `HTTP error! Status: ${response.status}`);
          setPredictionResult(data);
      } catch (err) {
          setError(err.message || 'Failed to get prediction. Please try again.');
          console.error("Prediction error:", err);
      }
      setIsLoading(false);
  };
  // === Form logic from HeartPredictionPage.js END ===

  return (
    <div className="homepage-container">
      <div className="homepage-content">
        <div className="homepage-form-section heart-prediction-form-wrapper"> 
          <h2>Heart Disease Risk Assessment</h2>
          <p className="form-intro">Complete the form below with your health information to assess your potential risk of heart disease. All fields are required for an accurate prediction.</p>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={handleSubmit}>
              <div className="form-columns">
                  {/* ----- Column 1 ----- */}
                  <div className="form-column">
                      <div className="form-group">
                          <label htmlFor="age_years">
                            Age (Years):
                            <Tooltip text="Your current age in years. Age is a significant factor in heart disease risk assessment." />
                          </label>
                          <input type="number" name="age_years" id="age_years" value={formData.age_years} onChange={handleChange} placeholder="e.g., 50" min="18" max="120" required />
                      </div>
                      <div className="form-group">
                          <label htmlFor="gender">
                            Gender:
                            <Tooltip text="Biological sex is a factor in heart disease risk profiles." />
                          </label>
                          <select name="gender" id="gender" value={formData.gender} onChange={handleChange}>
                              <option value="1">Female</option>
                              <option value="2">Male</option>
                          </select>
                      </div>
                      <div className="input-group bmi-inputs">
                          <h3>BMI Details <Tooltip text="Body Mass Index (BMI) is a measure of body fat based on height and weight." /></h3>
                          <div className="form-group">
                              <label htmlFor="height">
                            Height (cm):
                            <Tooltip text="Your height in centimeters (100 cm = 1 meter)." />
                          </label>
                          <input type="number" name="height" id="height" value={formData.height} onChange={handleChange} placeholder="e.g., 170" min="100" max="250" disabled={!useBmiCalculator} />
                          </div>
                          <div className="form-group">
                              <label htmlFor="weight">
                            Weight (kg):
                            <Tooltip text="Your weight in kilograms." />
                          </label>
                          <input type="number" name="weight" id="weight" value={formData.weight} onChange={handleChange} placeholder="e.g., 70" min="30" max="300" disabled={!useBmiCalculator} />
                          </div>
                          <div className="form-group">
                              <label htmlFor="bmi">
                            BMI:
                            <Tooltip text="BMI = weight(kg) / height²(m). Normal range is 18.5-24.9." />
                          </label>
                          <input type="number" step="0.01" name="bmi" id="bmi" value={useBmiCalculator ? bmi : formData.bmi} onChange={handleChange} placeholder="e.g., 24.2" min="10" max="50" readOnly={useBmiCalculator} required />
                          </div>
                          <button type="button" onClick={handleBmiToggle} className="btn-secondary">
                              {useBmiCalculator ? 'Enter BMI Manually' : 'Calculate BMI Automatically'}
                          </button>
                      </div>
                      <div className="input-group bp-inputs">
                          <h3>Blood Pressure <Tooltip text="Blood pressure is measured in mmHg and is a key indicator of cardiovascular health." /></h3>
                          <div className="form-group">
                              <label htmlFor="ap_hi">
                            Systolic (ap_hi):
                            <Tooltip text="The top number in blood pressure reading. Normal is typically below 120." />
                          </label>
                          <input type="number" name="ap_hi" id="ap_hi" value={formData.ap_hi} onChange={handleChange} placeholder="e.g., 120" min="80" max="220" required />
                          </div>
                          <div className="form-group">
                              <label htmlFor="ap_lo">
                            Diastolic (ap_lo):
                            <Tooltip text="The bottom number in blood pressure reading. Normal is typically below 80." />
                          </label>
                          <input type="number" name="ap_lo" id="ap_lo" value={formData.ap_lo} onChange={handleChange} placeholder="e.g., 80" min="40" max="120" required />
                          </div>
                      </div>
                  </div>
                  {/* ----- Column 2 ----- */}
                  <div className="form-column">
                      <div className="form-group">
                          <label htmlFor="cholesterol">
                            Cholesterol Level:
                            <Tooltip text="High cholesterol is a major risk factor for heart disease." />
                          </label>
                          <select name="cholesterol" id="cholesterol" value={formData.cholesterol} onChange={handleChange}>
                              <option value="1">Normal</option>
                              <option value="2">Above Normal</option>
                              <option value="3">Well Above Normal</option>
                          </select>
                      </div>
                      <div className="form-group">
                          <label htmlFor="gluc">
                            Glucose Level:
                            <Tooltip text="Blood glucose levels can indicate diabetes risk, which affects heart health." />
                          </label>
                          <select name="gluc" id="gluc" value={formData.gluc} onChange={handleChange}>
                              <option value="1">Normal</option>
                              <option value="2">Above Normal</option>
                              <option value="3">Well Above Normal</option>
                          </select>
                      </div>
                      <div className="form-group">
                          <label htmlFor="smoke">
                            Smoking Status:
                            <Tooltip text="Smoking significantly increases risk of heart disease." />
                          </label>
                          <select name="smoke" id="smoke" value={formData.smoke} onChange={handleChange}>
                              <option value="0">Non-Smoker</option>
                              <option value="1">Smoker</option>
                          </select>
                      </div>
                      <div className="form-group">
                          <label htmlFor="alco">
                            Alcohol Intake:
                            <Tooltip text="Regular alcohol consumption can impact heart health." />
                          </label>
                          <select name="alco" id="alco" value={formData.alco} onChange={handleChange}>
                              <option value="0">No</option>
                              <option value="1">Yes</option>
                          </select>
                      </div>
                      <div className="form-group">
                          <label htmlFor="active">
                            Physical Activity:
                            <Tooltip text="Regular physical activity reduces heart disease risk." />
                          </label>
                          <select name="active" id="active" value={formData.active} onChange={handleChange}>
                              <option value="0">No</option>
                              <option value="1">Yes</option>
                          </select>
                      </div>
                  </div>
              </div>
              <button type="submit" className="btn-submit" disabled={isLoading} style={{ marginTop: '20px' }}>
                  {isLoading ? 'Getting Prediction...' : 'Predict Heart Disease Risk'}
              </button>
          </form>
          {isLoading && <p className="loading-message">Loading results...</p>}
          {predictionResult && (
              <div className="prediction-result-container">
                  <h3>Prediction Result</h3>
                  <p>
                    <strong>Likelihood of Heart Disease:</strong> 
                    <span className={`risk-indicator ${predictionResult.prediction === 1 ? 'risk-high' : 'risk-low'}`}>
                      {predictionResult.prediction === 1 ? 'High Risk' : 'Low Risk'}
                    </span>
                  </p>
                  <p><strong>Probability (No Disease):</strong> {(predictionResult.probability_no_disease * 100).toFixed(2)}%</p>
                  <p><strong>Probability (Disease):</strong> {(predictionResult.probability_disease * 100).toFixed(2)}%</p>
                  
                  {predictionResult.prediction === 1 ? (
                    <div className="risk-recommendations">
                      <h4>Recommendations:</h4>
                      <ul>
                        <li>Consider consulting with a healthcare professional</li>
                        <li>Monitor your blood pressure regularly</li>
                        <li>Maintain a heart-healthy diet</li>
                        <li>Engage in regular physical activity</li>
                        <li>Avoid smoking and limit alcohol consumption</li>
                      </ul>
                    </div>
                  ) : (
                    <div className="risk-recommendations">
                      <h4>Recommendations:</h4>
                      <ul>
                        <li>Continue maintaining your healthy lifestyle</li>
                        <li>Regular check-ups are still important</li>
                        <li>Stay physically active</li>
                        <li>Maintain a balanced diet</li>
                      </ul>
                    </div>
                  )}
                  
                  <p className="disclaimer">This is a prediction based on the provided data and should not replace professional medical advice. Always consult with healthcare professionals for accurate diagnosis and treatment.</p>
              </div>
          )}
        </div>
        <div className="homepage-image-container">
          <div className="image-placeholder">
            <div className="info-card">
              <h3>About Heart Disease Risk</h3>
              <p>Heart disease remains one of the leading causes of death globally. Understanding your risk factors can help with early intervention and prevention.</p>
              <h4>Key Risk Factors:</h4>
              <ul>
                <li>Age and gender</li>
                <li>High blood pressure</li>
                <li>Elevated cholesterol</li>
                <li>Smoking</li>
                <li>Diabetes</li>
                <li>Obesity</li>
                <li>Physical inactivity</li>
                <li>Family history</li>
              </ul>
              <p>Our prediction model analyzes these factors to estimate your risk level.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeartPredictionPage;
