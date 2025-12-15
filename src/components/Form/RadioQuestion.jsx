import React from 'react';

const RadioQuestion = ({options, onAnswer, value}) => {
  return (
    <>
      {options.map((option) => (
        <div key={option.value} className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value={option.value}
              onChange={() => onAnswer(option.value)}
              checked={value === option.value}
            />
            <span>{option.label}</span>
          </label>
        </div>
      ))}
    </>
  );
};

export default RadioQuestion;