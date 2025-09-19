import React from 'react';
import taskdunAPI from '../services/taskdun-api.service';

export const TestBackendButton: React.FC = () => {
  const handleTest = async () => {
    try {
      console.log('🔄 Testando backend...');
      const result = await taskdunAPI.testConnection();
      console.log('✅ Backend conectado!', result);
      alert('Backend conectado com sucesso! Veja o console.');
    } catch (error) {
      console.error('❌ Erro:', error);
      alert('Erro na conexão. Veja o console.');
    }
  };

  return (
    <button
      onClick={handleTest}
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        padding: '10px 20px',
        backgroundColor: '#39FF14',
        color: 'black',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        zIndex: 9999,
      }}
    >
      🧪 Testar Backend
    </button>
  );
};
