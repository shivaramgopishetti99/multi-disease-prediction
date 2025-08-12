import React from 'react';
import { useNavigate } from "react-router-dom";
import './Prediction.css';  // Fixed CSS import path

const PredictionPage = () => {
  const navigate = useNavigate();

  const handlePrediction = (type) => {
    navigate(`/predict/${type}`);
  };

  return (
    <div className="prediction-page">
      <h1>Select a Prediction</h1>
      <div className="prediction-buttons">
        <button className="prediction-button heart" onClick={() => handlePrediction("heart")}>
          Heart Disease Prediction
        </button>
        <button className="prediction-button covid" onClick={() => handlePrediction("covid")}>
          COVID-19 Prediction
        </button>
        <button className="prediction-button diabetes" onClick={() => handlePrediction("diabetes")}>
          Diabetes Prediction
        </button>
      </div>
    </div>
  );
};

export default PredictionPage;
