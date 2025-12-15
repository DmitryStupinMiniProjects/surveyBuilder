import React from 'react';

const NavigationButtons = ({ onGoNext, onGoBack, isLastStep }) => {
  return (
    <div className="flex justify-between mt-6">
      <button
        className="px-4 py-2 rounded bg-gray-100 disabled:opacity-50"
        onClick={onGoBack}
      >
        Назад
      </button>

      <button
        className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
        onClick={onGoNext}
      >
        { isLastStep ? 'Завершить' : 'Далее' }
      </button>
    </div>
  );
};

export default NavigationButtons;