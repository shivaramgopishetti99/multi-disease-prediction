import React, { useState } from 'react';
import './CovidPredictionPage.css'; // Import specific CSS
// App.css provides .form-container, .btn-submit, .error-message etc.
// import { FaInfoCircle } from 'react-icons/fa';

const CovidPredictionPage = () => {
    // All features from the COVID-19 prediction notebook with tooltips for better UX
    const features = [
        // Symptoms
        { 
            name: 'Breathing Problem', 
            label: 'Breathing Problem', 
            tooltip: 'Difficulty breathing, shortness of breath, or feeling breathless',
            category: 'symptoms'
        },
        { 
            name: 'Fever', 
            label: 'Fever', 
            tooltip: 'Body temperature above 37.8°C (100.0°F)',
            category: 'symptoms'
        },
        { 
            name: 'Dry Cough', 
            label: 'Dry Cough', 
            tooltip: 'Cough without producing mucus or phlegm',
            category: 'symptoms'
        },
        { 
            name: 'Sore throat', 
            label: 'Sore Throat', 
            tooltip: 'Pain, irritation, or scratchiness in the throat',
            category: 'symptoms'
        },
        { 
            name: 'Running Nose', 
            label: 'Running Nose', 
            tooltip: 'Excess nasal drainage, also known as rhinorrhea',
            category: 'symptoms'
        },
        { 
            name: 'Headache', 
            label: 'Headache', 
            tooltip: 'Pain in any region of the head',
            category: 'symptoms'
        },
        { 
            name: 'Fatigue', 
            label: 'Fatigue', 
            tooltip: 'Extreme tiredness resulting from mental or physical exertion',
            category: 'symptoms'
        },
        { 
            name: 'Gastrointestinal', 
            label: 'Gastrointestinal Issues', 
            tooltip: 'Symptoms like nausea, vomiting, diarrhea, or abdominal pain',
            category: 'symptoms'
        },
        
        // Pre-existing conditions
        { 
            name: 'Asthma', 
            label: 'Asthma', 
            tooltip: 'Chronic respiratory condition causing breathing difficulty',
            category: 'conditions'
        },
        { 
            name: 'Chronic Lung Disease', 
            label: 'Chronic Lung Disease', 
            tooltip: 'Long-term respiratory conditions like COPD, emphysema, etc.',
            category: 'conditions'
        },
        { 
            name: 'Heart Disease', 
            label: 'Heart Disease', 
            tooltip: 'Pre-existing cardiovascular conditions',
            category: 'conditions'
        },
        { 
            name: 'Diabetes', 
            label: 'Diabetes', 
            tooltip: 'Condition affecting how your body processes blood sugar',
            category: 'conditions'
        },
        { 
            name: 'Hyper Tension', 
            label: 'Hyper Tension', 
            tooltip: 'High blood pressure condition',
            category: 'conditions'
        },
        
        // Exposure factors
        { 
            name: 'Abroad travel', 
            label: 'Abroad Travel Recently', 
            tooltip: 'International travel in the past 14 days',
            category: 'exposure'
        },
        { 
            name: 'Contact with COVID Patient', 
            label: 'Contact with COVID Patient', 
            tooltip: 'Close contact with a confirmed COVID-19 case',
            category: 'exposure'
        },
        { 
            name: 'Attended Large Gathering', 
            label: 'Attended Large Gathering', 
            tooltip: 'Present at events with many people in close proximity',
            category: 'exposure'
        },
        { 
            name: 'Visited Public Exposed Places', 
            label: 'Visited Public Places', 
            tooltip: 'Been to high-risk public areas like hospitals, markets, etc.',
            category: 'exposure'
        },
        { 
            name: 'Family working in Public Exposed Places', 
            label: 'Family in Public Places', 
            tooltip: 'Family members who work in high-exposure settings',
            category: 'exposure'
        },
        
        // Preventive measures
        { 
            name: 'Wearing Masks', 
            label: 'Wearing Masks', 
            tooltip: 'Consistent use of face masks in public',
            category: 'prevention'
        },
        { 
            name: 'Sanitization from Market', 
            label: 'Sanitization after Market', 
            tooltip: 'Regular sanitization after visiting public places',
            category: 'prevention'
        },
    ];

    const initialFormData = features.reduce((acc, feature) => {
        acc[feature.name] = 'No'; // Default all to 'No'
        return acc;
    }, {});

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

        try {
            // Create a properly formatted payload with all required fields
            const payload = {};
            
            // Map from the notebook's dataset column names to ensure exact match
            const fieldMapping = {
                // Direct mappings (same name)
                'Breathing Problem': 'Breathing Problem',
                'Fever': 'Fever',
                'Dry Cough': 'Dry Cough',
                'Sore throat': 'Sore throat',
                'Running Nose': 'Running Nose',
                'Asthma': 'Asthma',
                'Chronic Lung Disease': 'Chronic Lung Disease',
                'Headache': 'Headache',
                'Heart Disease': 'Heart Disease',
                'Diabetes': 'Diabetes',
                'Hyper Tension': 'Hyper Tension',
                'Abroad travel': 'Abroad travel',
                'Contact with COVID Patient': 'Contact with COVID Patient',
                'Attended Large Gathering': 'Attended Large Gathering',
                'Visited Public Exposed Places': 'Visited Public Exposed Places',
                'Family working in Public Exposed Places': 'Family working in Public Exposed Places',
                'Wearing Masks': 'Wearing Masks',
                'Sanitization from Market': 'Sanitization from Market',
                
                // Ensure exact match with backend expectations
                'Fatigue': 'Fatigue',
                'Gastrointestinal': 'Gastrointestinal'
            };
            
            // Process each form field and map to the correct API field name
            Object.keys(formData).forEach(key => {
                const apiFieldName = fieldMapping[key] || key;
                payload[apiFieldName] = formData[key];
            });
            
            // Ensure all required fields are present exactly as in the notebook
            const requiredFields = [
                'Breathing Problem', 'Fever', 'Dry Cough', 'Sore throat', 'Running Nose',
                'Asthma', 'Chronic Lung Disease', 'Headache', 'Heart Disease', 'Diabetes',
                'Hyper Tension', 'Fatigue', 'Gastrointestinal', 'Abroad travel',
                'Contact with COVID Patient', 'Attended Large Gathering',
                'Visited Public Exposed Places', 'Family working in Public Exposed Places',
                'Wearing Masks', 'Sanitization from Market'
            ];
            
            // Validate all required fields are present
            const missingFields = requiredFields.filter(field => !payload.hasOwnProperty(field));
            if (missingFields.length > 0) {
                throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
            }

            console.log('Sending COVID prediction payload:', payload);
            
            const response = await fetch('/api/predict/covid', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || `HTTP error! Status: ${response.status}`);
            }
            setPredictionResult(data);
        } catch (err) {
            setError(err.message || 'Failed to get prediction. Please try again.');
            console.error("COVID Prediction error:", err);
        }
        setIsLoading(false);
    };

    // Function to render tooltip
    const renderTooltip = (text) => (
        <div className="tooltip-wrapper">
            {/* <span className="tooltip-icon"><FaInfoCircle /></span> */}
            <span className="tooltip-text">{text}</span>
        </div>
    );

    return (
        <div className="form-container">
            <div className="covid-form-wrapper">
                <h2>COVID-19 Likelihood Assessment</h2>
                <p className="form-description">
                    This assessment helps evaluate your likelihood of COVID-19 based on symptoms, 
                    pre-existing conditions, and exposure factors. It is not a medical diagnosis.
                </p>
                {error && <p className="error-message">{error}</p>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-sections">
                        {/* Symptoms Section */}
                        <div className="form-section">
                            <h3 className="section-title">Symptoms</h3>
                            <div className="form-grid">
                                {features
                                    .filter(feature => feature.category === 'symptoms')
                                    .map(feature => (
                                        <div className="form-group" key={feature.name}>
                                            <label htmlFor={feature.name}>
                                                {feature.label}
                                                {feature.tooltip && renderTooltip(feature.tooltip)}
                                            </label>
                                            <select 
                                                name={feature.name} 
                                                id={feature.name} 
                                                value={formData[feature.name]} 
                                                onChange={handleChange}
                                                className="covid-select"
                                            >
                                                <option value="No">No</option>
                                                <option value="Yes">Yes</option>
                                            </select>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                        
                        {/* Pre-existing Conditions Section */}
                        <div className="form-section">
                            <h3 className="section-title">Pre-existing Conditions</h3>
                            <div className="form-grid">
                                {features
                                    .filter(feature => feature.category === 'conditions')
                                    .map(feature => (
                                        <div className="form-group" key={feature.name}>
                                            <label htmlFor={feature.name}>
                                                {feature.label}
                                                {feature.tooltip && renderTooltip(feature.tooltip)}
                                            </label>
                                            <select 
                                                name={feature.name} 
                                                id={feature.name} 
                                                value={formData[feature.name]} 
                                                onChange={handleChange}
                                                className="covid-select"
                                            >
                                                <option value="No">No</option>
                                                <option value="Yes">Yes</option>
                                            </select>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                        
                        {/* Exposure Factors Section */}
                        <div className="form-section">
                            <h3 className="section-title">Exposure Factors</h3>
                            <div className="form-grid">
                                {features
                                    .filter(feature => feature.category === 'exposure')
                                    .map(feature => (
                                        <div className="form-group" key={feature.name}>
                                            <label htmlFor={feature.name}>
                                                {feature.label}
                                                {feature.tooltip && renderTooltip(feature.tooltip)}
                                            </label>
                                            <select 
                                                name={feature.name} 
                                                id={feature.name} 
                                                value={formData[feature.name]} 
                                                onChange={handleChange}
                                                className="covid-select"
                                            >
                                                <option value="No">No</option>
                                                <option value="Yes">Yes</option>
                                            </select>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                        
                        {/* Preventive Measures Section */}
                        <div className="form-section">
                            <h3 className="section-title">Preventive Measures</h3>
                            <div className="form-grid">
                                {features
                                    .filter(feature => feature.category === 'prevention')
                                    .map(feature => (
                                        <div className="form-group" key={feature.name}>
                                            <label htmlFor={feature.name}>
                                                {feature.label}
                                                {feature.tooltip && renderTooltip(feature.tooltip)}
                                            </label>
                                            <select 
                                                name={feature.name} 
                                                id={feature.name} 
                                                value={formData[feature.name]} 
                                                onChange={handleChange}
                                                className="covid-select"
                                            >
                                                <option value="No">No</option>
                                                <option value="Yes">Yes</option>
                                            </select>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit" className="btn-submit" disabled={isLoading}>
                        {isLoading ? 'Assessing...' : 'Assess COVID-19 Likelihood'}
                    </button>
                </form>

                {isLoading && <p className="loading-message">Loading results...</p>}

                {predictionResult && (
                    <div className="prediction-result-container">
                        <h3>Assessment Result</h3>
                        <div className={`result-badge ${predictionResult.prediction === 1 ? 'high-risk' : 'low-risk'}`}>
                            {predictionResult.prediction === 1 ? 'High Likelihood' : 'Low Likelihood'}
                        </div>
                        
                        <div className="probability-bars">
                            <div className="probability-item">
                                <div className="probability-label">Probability of No COVID-19:</div>
                                <div className="probability-bar-container">
                                    <div 
                                        className="probability-bar no-covid" 
                                        style={{width: `${(predictionResult.probability_no_covid * 100).toFixed(2)}%`}}
                                    ></div>
                                    <span className="probability-value">{(predictionResult.probability_no_covid * 100).toFixed(2)}%</span>
                                </div>
                            </div>
                            
                            <div className="probability-item">
                                <div className="probability-label">Probability of COVID-19:</div>
                                <div className="probability-bar-container">
                                    <div 
                                        className="probability-bar covid" 
                                        style={{width: `${(predictionResult.probability_covid * 100).toFixed(2)}%`}}
                                    ></div>
                                    <span className="probability-value">{(predictionResult.probability_covid * 100).toFixed(2)}%</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="recommendation-box">
                            <h4>Recommendations</h4>
                            {predictionResult.prediction === 1 ? (
                                <ul>
                                    <li>Self-isolate immediately to prevent potential spread</li>
                                    <li>Contact your healthcare provider or local COVID-19 testing center</li>
                                    <li>Monitor your symptoms closely, especially breathing difficulties</li>
                                    <li>Ensure proper hydration and rest</li>
                                </ul>
                            ) : (
                                <ul>
                                    <li>Continue following preventive measures (masks, hand hygiene)</li>
                                    <li>Monitor for any new or worsening symptoms</li>
                                    <li>Maintain social distancing in public places</li>
                                    <li>Consider testing if you develop new symptoms</li>
                                </ul>
                            )}
                        </div>
                        
                        <p className="disclaimer">
                            <strong>Important:</strong> This is an AI-based prediction and not a medical diagnosis. 
                            Please consult healthcare professionals for proper medical advice and testing.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CovidPredictionPage; 