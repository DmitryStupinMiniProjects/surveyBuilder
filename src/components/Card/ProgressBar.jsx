import React from 'react';

const ProgressBar = ({ currentStep, totalSteps }) => {
  return (
    <div className="mb-6">
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-2 bg-blue-500 transition-all"
          style={{width: `${(currentStep / totalSteps) * 100}%`}}
        />
      </div>
      <p className="mt-2 text-sm text-gray-600 text-center">
        Вопрос {currentStep} из {totalSteps}
      </p>
    </div>
  );
};

export default ProgressBar;