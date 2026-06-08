import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    Age: '',
    EDUC: '',
    SES: '',
    MMSE: '',
    eTIV: '',
    nWBV: '',
    ASF: '',
    Gender: 'M'
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    const payload = {
      Age: parseFloat(formData.Age),
      EDUC: parseFloat(formData.EDUC),
      SES: parseFloat(formData.SES),
      MMSE: parseFloat(formData.MMSE),
      eTIV: parseFloat(formData.eTIV),
      nWBV: parseFloat(formData.nWBV),
      ASF: parseFloat(formData.ASF),
      Gender: formData.Gender
    }

    try {
      const response = await fetch('https://dementia-diagnostic-api.onrender.com/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Failed to fetch prediction')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Error connecting to the AI model. Is the Python server running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-wrapper">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>Dementia Diagnostic System</h1>
          <p>Powered by Random Forest Machine Learning</p>
        </div>

        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <div className="input-grid">
              <div className="input-group">
                <label>Patient Age</label>
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  step="1"
                  required
                />
              </div>

              <div className="input-group">
                <label>Years of Education (EDUC)</label>
                <input
                  type="number"
                  name="EDUC"
                  value={formData.EDUC}
                  onChange={handleChange}
                  step="1"
                  required
                />
              </div>

              <div className="input-group">
                <label>Socioeconomic Status (SES 1-5)</label>
                <input
                  type="number"
                  name="SES"
                  value={formData.SES}
                  onChange={handleChange}
                  step="1"
                  required
                />
              </div>

              <div className="input-group">
                <label>MMSE Score (0-30)</label>
                <input
                  type="number"
                  name="MMSE"
                  value={formData.MMSE}
                  onChange={handleChange}
                  step="1"
                  required
                />
              </div>

              <div className="input-group">
                <label>Estimated Total Intracranial Vol (eTIV)</label>
                <input
                  type="number"
                  name="eTIV"
                  value={formData.eTIV}
                  onChange={handleChange}
                  step="1"
                  required
                />
              </div>

              <div className="input-group">
                <label>Normalized Whole Brain Vol (nWBV)</label>
                <input
                  type="number"
                  name="nWBV"
                  value={formData.nWBV}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>

              <div className="input-group">
                <label>Atlas Scaling Factor (ASF)</label>
                <input
                  type="number"
                  name="ASF"
                  value={formData.ASF}
                  onChange={handleChange}
                  step="0.001"
                  required
                />
              </div>

              <div className="input-group">
                <label>Biological Sex</label>
                <select
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                >
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
            </div>

            <div className="submit-btn-container">
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Analyzing Patient Data...' : 'Run Diagnostic AI'}
              </button>
            </div>
          </form>

          {error && <div className="error-message">{error}</div>}

          {result && (
            <div className={`result-container ${result.prediction_code === 1 ? 'high-risk' : 'low-risk'}`}>
              <h2 className="result-title">Diagnostic Result</h2>
              <p className="result-diagnosis">{result.diagnosis}</p>
              <div className="confidence-badge">
                Model Confidence: <strong>{result.confidence_score}%</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
