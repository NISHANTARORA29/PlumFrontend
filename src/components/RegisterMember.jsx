// src/components/RegisterMember.jsx
import React, { useState } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { registerMember } from '../services/api';

const RegisterMember = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    member_id: '',
    member_name: '',
    member_join_date: '',
    hospital: '',
    previous_claims_ytd: 0,
    cashless_request: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await registerMember({
        ...formData,
        previous_claims_ytd: parseFloat(formData.previous_claims_ytd),
      });
      setResult(data);
      setFormData({
        member_id: '',
        member_name: '',
        member_join_date: '',
        hospital: '',
        previous_claims_ytd: 0,
        cashless_request: false,
      });
    } catch (err) {
      setError(err.response?.data?.detail || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Register New Member</h2>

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
          <label>Member Name</label>
          <input
            type="text"
            name="member_name"
            value={formData.member_name}
            onChange={handleChange}
            required
            placeholder="e.g., Deepak Shah"
          />
        </div>

        <div className="form-group">
          <label>Member Join Date</label>
          <input
            type="date"
            name="member_join_date"
            value={formData.member_join_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Hospital (Optional)</label>
          <input
            type="text"
            name="hospital"
            value={formData.hospital}
            onChange={handleChange}
            placeholder="e.g., Apollo Hospitals"
          />
        </div>

        <div className="form-group">
          <label>Previous Claims YTD (₹)</label>
          <input
            type="number"
            name="previous_claims_ytd"
            value={formData.previous_claims_ytd}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="cashless"
            name="cashless_request"
            checked={formData.cashless_request}
            onChange={handleChange}
          />
          <label htmlFor="cashless">Cashless Request</label>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <span>Registering...</span>
            </div>
          ) : (
            'Register Member'
          )}
        </button>
      </form>

      {result && (
        <div className="alert alert-success">
          <div className="alert-title">
            <CheckCircle size={24} />
            Member Registered Successfully!
          </div>
          <div className="alert-content">
            <div className="alert-details">
              <p><strong>Member ID:</strong> {result.member_id}</p>
              <p><strong>Name:</strong> {result.member_name}</p>
              <p><strong>Registered At:</strong> {new Date(result.registered_at).toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <div className="alert-title">
            <AlertCircle size={24} />
            Registration Failed
          </div>
          <div className="alert-content">{error}</div>
        </div>
      )}
    </div>
  );
};

export default RegisterMember;