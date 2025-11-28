// src/App.jsx
import React, { useState } from 'react';
import Layout from './components/Layout';
import RegisterMember from './components/RegisterMember';
import UploadDocuments from './components/UploadDocuments';
import ViewResults from './components/ViewResults';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('register');

  const renderContent = () => {
    switch (activeTab) {
      case 'register':
        return <RegisterMember />;
      case 'upload':
        return <UploadDocuments />;
      case 'results':
        return <ViewResults />;
      default:
        return <RegisterMember />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;