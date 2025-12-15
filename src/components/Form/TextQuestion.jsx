import React from 'react';

const TextQuestion = ({onAnswer, placeholder, value = ''}) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onAnswer(event.target.value)}
      placeholder={placeholder}
      className="border rounded p-2 w-full"
    />
  );
};

export default TextQuestion;