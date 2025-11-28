// src/components/Layout.jsx
import React from 'react';
import { UserPlus, Upload, FileText } from 'lucide-react';

const Layout = ({ activeTab, setActiveTab, children }) => {
  const tabs = [
    { id: 'register', label: 'Register Member', icon: UserPlus },
    { id: 'upload', label: 'Upload Documents', icon: Upload },
    { id: 'results', label: 'View Results', icon: FileText },
  ];

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>OPD Claim Adjudication System</h1>
        <p>Powered by Supabase & AI | Fast, Accurate, Reliable</p>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        {children}
      </div>
    </div>
  );
};

export default Layout;