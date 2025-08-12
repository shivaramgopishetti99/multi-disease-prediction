import React, { useState } from "react";
import "./HeartPredictionPage.css";

function HeartPredictionPage() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    age: "",
    sex: "1", // 1 for male, 0 for female
    cp: "0", // chest pain type
    trestbps: "", // resting blood pressure
    chol: "", // serum cholesterol
    fbs: "0", // fasting blood sugar
    restecg: "0", // resting electrocardiographic results
    thalach: "", // maximum heart rate achieved
    exang: "0", // exercise induced angina
    oldpeak: "", // ST depression induced by exercise
    slope: "0", // slope of the peak exercise ST segment
    ca: "0", // number of major vessels colored by fluoroscopy
    thal: "1" // thalassemia
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);
    setError(null);

    try {
      // Convert form data to the format expected by the backend
      const apiData = {};

      // Copy all form data fields to apiData
      Object.keys(formData).forEach((key) => {
        // Convert string values to numbers where appropriate
        apiData[key] = isNaN(formData[key]) ? formData[key] : Number(formData[key]);
      });

      console.log("Sending data to API:", apiData);

      try {
        // Make API call to the backend
        console.log("Attempting to connect to API at http://127.0.0.1:5000/api/predict");
        const response = await fetch("http://127.0.0.1:5000/api/predict", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(apiData),
        });

        console.log("API response status:", response.status);
        
        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }
        
        const result = await response.json();
        console.log("Prediction result:", result);
        setPrediction(result);
      } catch (fetchError) {
        console.error("Fetch error details:", fetchError);
        setError(`API connection failed: ${fetchError.message}`);
      }
    } catch (err) {
      console.error("Error making prediction:", err);
      setError(err.message || "An error occurred while making the prediction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="heart-prediction-container p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Heart Disease Prediction</h2>
      <p className="description mb-4 text-center">
        This tool uses machine learning to predict the likelihood of heart disease based on your health data.
        Please fill out all fields accurately for the best results.
      </p>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-group">
          <label className="block font-medium mb-1">Age</label>
          <input
            className="w-full p-2 border rounded"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            max="120"
          />
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Resting Blood Pressure (mm Hg)</label>
          <input
            className="w-full p-2 border rounded"
            type="number"
            name="trestbps"
            value={formData.trestbps}
            onChange={handleChange}
            required
            min="80"
            max="240"
          />
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Gender</label>
          <select
            className="w-full p-2 border rounded"
            name="sex"
            value={formData.sex}
            onChange={handleChange}
            required
          >
            <option value="1">Male</option>
            <option value="0">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Serum Cholesterol (mg/dl)</label>
          <input
            className="w-full p-2 border rounded"
            type="number"
            name="chol"
            value={formData.chol}
            onChange={handleChange}
            required
            min="100"
            max="600"
          />
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Maximum Heart Rate</label>
          <input
            className="w-full p-2 border rounded"
            type="number"
            name="thalach"
            value={formData.thalach}
            onChange={handleChange}
            required
            min="60"
            max="220"
          />
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Chest Pain Type</label>
          <select
            className="w-full p-2 border rounded"
            name="cp"
            value={formData.cp}
            onChange={handleChange}
            required
          >
            <option value="0">Typical Angina</option>
            <option value="1">Atypical Angina</option>
            <option value="2">Non-anginal Pain</option>
            <option value="3">Asymptomatic</option>
          </select>
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Fasting Blood Sugar &gt; 120 mg/dl</label>
          <select
            className="w-full p-2 border rounded"
            name="fbs"
            value={formData.fbs}
            onChange={handleChange}
            required
          >
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Resting ECG Results</label>
          <select
            className="w-full p-2 border rounded"
            name="restecg"
            value={formData.restecg}
            onChange={handleChange}
            required
          >
            <option value="0">Normal</option>
            <option value="1">ST-T Wave Abnormality</option>
            <option value="2">Left Ventricular Hypertrophy</option>
          </select>
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Exercise Induced Angina</label>
          <select
            className="w-full p-2 border rounded"
            name="exang"
            value={formData.exang}
            onChange={handleChange}
            required
          >
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">ST Depression Induced by Exercise</label>
          <input
            className="w-full p-2 border rounded"
            type="number"
            name="oldpeak"
            value={formData.oldpeak}
            onChange={handleChange}
            required
            step="0.1"
            min="0"
            max="10"
          />
        </div>

        <div className="form-group">
          <label className="block font-medium mb-1">Slope of Peak Exercise ST Segment</label>
          <select
            className="w-full p-2 border rounded"
            name="slope"
            value={formData.slope}
            onChange={handleChange}
            required
          >
            <option value="0">Upsloping</option>
            <option value="1">Flat</option>
            <option value="2">Downsloping</option>
          </select>
        </div>
        
        <div className="form-group">
          <label className="block font-medium mb-1">Number of Major Vessels</label>
          <select
            className="w-full p-2 border rounded"
            name="ca"
            value={formData.ca}
            onChange={handleChange}
            required
          >
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
        
        <div className="form-group">
          <label className="block font-medium mb-1">Thalassemia</label>
          <select
            className="w-full p-2 border rounded"
            name="thal"
            value={formData.thal}
            onChange={handleChange}
            required
          >
            <option value="1">Normal</option>
            <option value="2">Fixed Defect</option>
            <option value="3">Reversible Defect</option>
          </select>
        </div>

          {/* Heart Disease Prediction Information */}
          <div className="col-span-2 mt-4 p-4 bg-blue-50 rounded border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">About Heart Disease Prediction</h3>
            <p className="text-sm mb-2">
              This form collects important cardiac health indicators to assess your risk of heart disease.
              The prediction is based on a machine learning model trained on medical data.
            </p>
            <p className="text-sm text-gray-600">
              Please fill out all fields accurately for the best results. This tool is for informational purposes only
              and does not replace professional medical advice.
            </p>
          </div>

        <div className="col-span-2 mt-6 text-center">
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-300"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Predict'}
          </button>
        </div>
      </form>
    
      {loading && (
        <div className="prediction-result loading mt-6 p-4 bg-gray-100 rounded">
          <p className="text-center">Processing your data...</p>
        </div>
      )}
      
      {error && (
        <div className="prediction-result error mt-6 p-4 bg-red-100 rounded">
          <h3 className="font-bold text-red-700">Error</h3>
          <p>{error}</p>
        </div>
      )}
      
      {prediction && (
        <div className={`prediction-result mt-6 p-6 rounded ${prediction.prediction === 1 ? 'bg-red-50' : 'bg-green-50'}`}>
          <h3 className="font-bold text-xl mb-4 text-center">{prediction.prediction === 1 ? 'Heart Disease Risk Detected' : 'Low Heart Disease Risk'}</h3>
          <p className="text-lg mb-2 text-center font-medium">{prediction.message}</p>
          <p className="text-center mb-4">Probability: <span className="font-bold">{(prediction.probability * 100).toFixed(2)}%</span></p>
          
          <div className="prediction-advice mt-4 p-4 bg-white rounded shadow-sm">
            <h4 className="font-bold mb-2">What does this mean?</h4>
            {prediction.prediction === 1 ? (
              <div>
                <p className="mb-2">The model predicts that you may have a higher risk of heart disease. Please consult with a healthcare professional for proper diagnosis and advice.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Schedule an appointment with your doctor</li>
                  <li>Discuss your risk factors and symptoms</li>
                  <li>Consider lifestyle changes like diet and exercise</li>
                  <li>Monitor your blood pressure and cholesterol regularly</li>
                </ul>
              </div>
            ) : (
              <div>
                <p className="mb-2">The model predicts that you have a lower risk of heart disease. However, it's always good to maintain a healthy lifestyle.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Continue regular check-ups with your doctor</li>
                  <li>Maintain a balanced diet and regular exercise</li>
                  <li>Avoid smoking and limit alcohol consumption</li>
                  <li>Manage stress through relaxation techniques</li>
                </ul>
              </div>
            )}
            <p className="text-xs text-gray-500 mt-4 italic">Disclaimer: This prediction is based on a machine learning model and should not be considered as medical advice. Always consult with healthcare professionals for proper diagnosis and treatment.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeartPredictionPage;
