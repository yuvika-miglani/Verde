import React, { useState, useEffect } from 'react';

const CesiumTest = () => {
  const [cesiumStatus, setCesiumStatus] = useState('loading');

  useEffect(() => {
    const loadCesium = async () => {
      try {
        const cesium = await import('cesium');
        console.log('Cesium loaded successfully:', cesium);
        setCesiumStatus('success');
      } catch (error) {
        console.error('Error loading Cesium:', error);
        setCesiumStatus('error');
      }
    };

    loadCesium();
  }, []);

  return (
    <div style={{ padding: '20px', color: 'white' }}>
      <h2>Cesium Test</h2>
      <p>Status: {cesiumStatus}</p>
      {cesiumStatus === 'loading' && <p>Loading Cesium...</p>}
      {cesiumStatus === 'success' && <p>✅ Cesium loaded successfully!</p>}
      {cesiumStatus === 'error' && <p>❌ Error loading Cesium</p>}
    </div>
  );
};

export default CesiumTest;