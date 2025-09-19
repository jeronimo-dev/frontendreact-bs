import React from 'react';

interface PENSEGenerationModalProps {
  isOpen: boolean;
  status: string | null;
}

export const PENSEGenerationModal: React.FC<PENSEGenerationModalProps> = ({
  isOpen,
  status,
}) => {
  if (!isOpen) return null;

  const statusEmojis: Record<string, string> = {
    processing: '🧠',
    generating_narrative: '✍️',
    defining_strategy: '🎯',
    creating_ocean_blue: '🌊',
    finalizing: '🚀',
  };

  const currentEmoji = status ? statusEmojis[status] || '⚡' : '⚡';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg p-8 max-w-md w-full">
        <div className="flex flex-col items-center">
          <div className="text-6xl mb-4 animate-bounce">{currentEmoji}</div>

          <h2 className="text-2xl font-bold text-white mb-2">
            Gerando P.E.N.S.E.
          </h2>

          <p className="text-gray-400 text-center mb-4">
            {status === 'processing' && 'Dunner Alfa analisando...'}
            {status === 'generating_narrative' &&
              'Criando narrativa de marca...'}
            {status === 'defining_strategy' &&
              'Definindo estratégia matadora...'}
            {status === 'creating_ocean_blue' &&
              'Encontrando seu Oceano Azul...'}
            {status === 'finalizing' && 'Finalizando documento...'}
            {!status && 'Iniciando processo...'}
          </p>

          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full animate-pulse"
              style={{ width: '60%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
