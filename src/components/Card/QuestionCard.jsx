import React from 'react';
import RadioQuestion from "../Form/RadioQuestion.jsx";
import CheckboxQuestion from "../Form/CheckboxQuestion.jsx";
import SelectQuestion from "../Form/SelectQuestion.jsx";
import TextQuestion from "../Form/TextQuestion.jsx";

const QuestionCard = ({ question, onAnswer, value }) => {
  const questionTypeComponent = {
    radio: RadioQuestion,
    checkbox: CheckboxQuestion,
    select: SelectQuestion,
    text: TextQuestion
  }

  const SelectedComponent = questionTypeComponent[question.type]

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-2">
        {question.title}
      </h2>
      <p
        className="text-gray-500 mb-3"
      >
        {question?.description}
      </p>
      <SelectedComponent
        options={question.options}
        onAnswer={(value) => onAnswer(question.id, value)}
        value={value}
      />
    </div>
  );
};

export default QuestionCard;