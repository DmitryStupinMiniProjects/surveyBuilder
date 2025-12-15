import React from 'react';

const CheckboxQuestion = ({options, onAnswer, value = []}) => {
  const toggleOption = (optionValue) => {
    let newValue;

    if (value.includes(optionValue)) {
      newValue = value.filter(v => v !== optionValue)
    } else {
      newValue = [...value, optionValue]
    }

    onAnswer(newValue)
  }

  return (
    <>
      {options.map((option) => (
        <div key={option.value} className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              value={option.value}
              onChange={() => toggleOption(option.value)}
              checked={value.includes(option.value)}
            />
            <span>{option.label}</span>
          </label>
        </div>
      ))}
    </>

  );
};

export default CheckboxQuestion;