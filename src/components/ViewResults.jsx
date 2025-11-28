// src/components/ViewResults.jsx
import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { getClaimResult } from '../services/api';

const ViewResults = () => {
  const [claimId, setClaimId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!claimId.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await getClaimResult(claimId.trim());
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>View Claim Results</h2>

      <form onSubmit={handleSearch}>
        <div className="search-box">
          <input
            type="text"
            value={claimId}
            onChange={(e) => setClaimId(e.target.value)}
            placeholder="Enter Claim ID (e.g., CLM_20251128221025)"
            required
          />
          <button type="submit" disabled={loading} className="btn-search">
            {loading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <Search size={18} />
                <span>Search</span>
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="alert alert-error">
          <div className="alert-title">
            <AlertCircle size={24} />
            Claim Not Found
          </div>
          <div className="alert-content">{error}</div>
        </div>
      )}

      {result && (
        <div className="result-card">
          <div className={`result-header ${result.decision === 'APPROVED' ? 'approved' : 'rejected'}`}>
            <div className="result-status">
              {result.decision === 'APPROVED' ? (
                <CheckCircle size={32} />
              ) : (
                <XCircle size={32} />
              )}
              <div>
                <h3>Claim {result.decision}</h3>
                <p>Confidence: {(result.confidence_score * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="result-amount">
              <div className="amount">₹{result.approved_amount.toFixed(2)}</div>
              <div className="label">Approved Amount</div>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <label>Claim ID</label>
              <div className="value">{result.claim_id}</div>
            </div>
            <div className="info-item">
              <label>Member ID</label>
              <div className="value">{result.member_id}</div>
            </div>
            <div className="info-item">
              <label>Member Name</label>
              <div className="value">{result.member_name}</div>
            </div>
            <div className="info-item">
              <label>Hospital</label>
              <div className="value">{result.hospital || 'N/A'}</div>
            </div>
            <div className="info-item">
              <label>Treatment Date</label>
              <div className="value">{new Date(result.treatment_date).toLocaleDateString()}</div>
            </div>
            <div className="info-item">
              <label>Processed At</label>
              <div className="value">{new Date(result.processed_at).toLocaleString()}</div>
            </div>
            <div className="info-item">
              <label>Claim Amount</label>
              <div className="value">₹{result.claim_amount.toFixed(2)}</div>
            </div>
            <div className="info-item">
              <label>Deductions</label>
              <div className="value">₹{(result.deductions.copay + result.deductions.discount).toFixed(2)}</div>
            </div>
          </div>

          {result.rejection_reasons && result.rejection_reasons.length > 0 && (
            <div className="alert alert-error" style={{ marginTop: 0 }}>
              <div className="alert-title">
                <XCircle size={20} />
                Rejection Reasons
              </div>
              <div className="alert-content">
                <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                  {result.rejection_reasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {result.flags && result.flags.length > 0 && (
            <div className="alert alert-warning">
              <div className="alert-title">
                <AlertCircle size={20} />
                Flags
              </div>
              <div className="alert-content">
                <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                  {result.flags.map((flag, index) => (
                    <li key={index}>{flag}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {result.notes && (
            <div className="alert" style={{ background: '#eef2ff', border: '2px solid #818cf8', color: '#3730a3' }}>
              <div className="alert-title">
                <AlertCircle size={20} />
                Additional Notes
              </div>
              <div className="alert-content">{result.notes}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ViewResults;