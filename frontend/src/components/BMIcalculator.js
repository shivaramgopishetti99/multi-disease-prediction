// src/components/BmiCalculator.js
import React, { useState } from "react";

const BmiCalculator = ({ onCalculate }) => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [isOpen, setIsOpen] = useState(false); // State to toggle visibility

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const heightMeters = h / 100;
      const bmiValue = (w / (heightMeters * heightMeters)).toFixed(1);
      setBmi(bmiValue);
      onCalculate(bmiValue); // Pass the calculated BMI to the parent component
    } else {
      setBmi("");
    }
  };

  return (
    <div className="bmi-panel">
      <button
        className="bmi-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Hide BMI Calculator" : "Open BMI Calculator"}
      </button>
      {isOpen && (
        <div className="bmi-calculator-content">
          <h3>BMI Calculator</h3>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Height (cm)"
            className="bmi-input"
          />
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Weight (kg)"
            className="bmi-input"
          />
          <button
            onClick={calculateBMI}
            className="bmi-calculate-button"
          >
            Calculate BMI
          </button>
          {bmi && <p className="bmi-result">Your BMI is: {bmi}</p>}
        </div>
      )}
    </div>
  );
};

export default BmiCalculator;