import React from 'react';

const SelectQuestion = ({options, onAnswer, value = ''}) => {
  return (
    <select
      defaultValue={value}
      className="border rounded p-2 w-full bg-white"
      onChange={(event) => onAnswer(event.target.value)}
    >
      <option
        value=""
        disabled
      >
        Выберите вариант...
      </option>
      {options.map((option) => (
        <option
          key={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default SelectQuestion;