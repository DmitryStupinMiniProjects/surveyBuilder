import React, {useState} from 'react';
import ProgressBar from "./Card/ProgressBar.jsx";
import QuestionCard from "./Card/QuestionCard.jsx";
import NavigationButtons from "./Card/NavigationButtons.jsx";

const SurveyForm = ({ questions, onAnswer, answers }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const currentQuestion = questions[currentStep - 1]
  const isLastStep = currentStep === questions.length

  const onGoNext = () => {
    if (isLastStep) return false
    if (!answers[currentQuestion.id]) return false
    setCurrentStep(prev => prev + 1)
  }

  const onGoBack = () => {
    if (currentStep === 1) return false
    setCurrentStep(prev => prev - 1)
  }

  return (
    <>
      <ProgressBar
        currentStep={currentStep}
        totalSteps={questions.length}
      />
      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        onAnswer={onAnswer}
        value={answers[currentQuestion.id]}
      />
      <NavigationButtons onGoBack={onGoBack} onGoNext={onGoNext} isLastStep={isLastStep} />
    </>
  );
};

export default SurveyForm;