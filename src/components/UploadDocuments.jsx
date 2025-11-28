// src/components/UploadDocuments.jsx
import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Upload } from 'lucide-react';
import { uploadDocuments } from '../services/api';

const UploadDocuments = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    member_id: '',
    treatment_date: '',
    prescription: null,
    bill: null,
    test_report: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({
      ...formData,
      [name]: files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = new FormData();
      data.append('member_id', formData.member_id);
      data.append('treatment_date', formData.treatment_date);
      data.append('prescription', formData.prescription);
      data.append('bill', formData.bill);
      if (formData.test_report) {
        data.append('test_report', formData.test_report);
      }

      const response = await uploadDocuments(data);
      setResult(response);
      
      setFormData({
        member_id: '',
        treatment_date: '',
        prescription: null,
        bill: null,
        test_report: null,
      });
      document.getElementById('prescription-input').value = '';
      document.getElementById('bill-input').value = '';
      document.getElementById('test-report-input').value = '';
    } catch (err) {
      setError(err.response?.data?.detail || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Upload Claim Documents</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Member ID</label>
          <input
            type="text"
            name="member_id"
            value={formData.member_id}
            onChange={handleChange}
            required
            placeholder="e.g., EMP010"
          />
        </div>

        <div className="form-group">
          <label>Treatment Date</label>
          <input
            type="date"
            name="treatment_date"
            value={formData.treatment_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Prescription</label>
          <div 
            className={`file-upload-area ${formData.prescription ? 'has-file' : ''}`}
            onClick={() => document.getElementById('prescription-input').click()}
          >
            <Upload className="upload-icon" size={40} />
            <div className="upload-label">
              {formData.prescription ? 'Change File' : 'Click to Choose Prescription'}
            </div>
            <input
              id="prescription-input"
              name="prescription"
              type="file"
              onChange={handleFileChange}
              required
              accept="image/*,.pdf"
              style={{ display: 'none' }}
            />
            <div className="upload-hint">PNG, JPG, or PDF (Max 10MB)</div>
            {formData.prescription && (
              <div className="file-name" onClick={(e) => e.stopPropagation()}>
                <CheckCircle size={16} />
                {formData.prescription.name}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Bill</label>
          <div 
            className={`file-upload-area ${formData.bill ? 'has-file' : ''}`}
            onClick={() => document.getElementById('bill-input').click()}
          >
            <Upload className="upload-icon" size={40} />
            <div className="upload-label">
              {formData.bill ? 'Change File' : 'Click to Choose Bill'}
            </div>
            <input
              id="bill-input"
              name="bill"
              type="file"
              onChange={handleFileChange}
              required
              accept="image/*,.pdf"
              style={{ display: 'none' }}
            />
            <div className="upload-hint">PNG, JPG, or PDF (Max 10MB)</div>
            {formData.bill && (
              <div className="file-name" onClick={(e) => e.stopPropagation()}>
                <CheckCircle size={16} />
                {formData.bill.name}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Test Report (Optional)</label>
          <div 
            className={`file-upload-area ${formData.test_report ? 'has-file' : ''}`}
            onClick={() => document.getElementById('test-report-input').click()}
          >
            <Upload className="upload-icon" size={40} />
            <div className="upload-label">
              {formData.test_report ? 'Change File' : 'Click to Choose Test Report'}
            </div>
            <input
              id="test-report-input"
              name="test_report"
              type="file"
              onChange={handleFileChange}
              accept="image/*,.pdf"
              style={{ display: 'none' }}
            />
            <div className="upload-hint">PNG, JPG, or PDF (Max 10MB)</div>
            {formData.test_report && (
              <div className="file-name" onClick={(e) => e.stopPropagation()}>
                <CheckCircle size={16} />
                {formData.test_report.name}
              </div>
            )}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <span>Processing Claim...</span>
            </div>
          ) : (
            'Submit Claim'
          )}
        </button>
      </form>

      {result && (
        <div className={`alert ${result.decision === 'APPROVED' ? 'alert-success' : 'alert-error'}`}>
          <div className="alert-title">
            {result.decision === 'APPROVED' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
            Claim {result.decision}!
          </div>
          <div className="alert-content">
            <div className="alert-details">
              <p><strong>Claim ID:</strong> {result.claim_id}</p>
              <p><strong>Member:</strong> {result.member_name} ({result.member_id})</p>
              <p><strong>Approved Amount:</strong> ₹{result.approved_amount?.toFixed(2) || '0.00'}</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <div className="alert-title">
            <AlertCircle size={24} />
            Claim Processing Failed
          </div>
          <div className="alert-content">{error}</div>
        </div>
      )}
    </div>
  );
};

export default UploadDocuments;