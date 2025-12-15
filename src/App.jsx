import SurveyForm from "./components/SurveyForm.jsx";
import SummaryPanel from "./components/SummaryPanel.jsx";
import { surveyQuestions } from "./data/question.js";
import {useState} from "react";
import QuestionCreator from "./components/QuestionCreator.jsx";

function App() {
  const [answers, setAnswers] = useState({})
  const [questions, setQuestions] = useState(surveyQuestions)

  const onAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
    [questionId]: value
    }))
  }

  const addQuestion = (newQuestion) => {
    setQuestions(prev => [...prev, newQuestion]);
  };

  const resetAnswers = () => {
    setAnswers({})
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Опрос о путешествиях</h1>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white rounded-2xl shadow p-6">
            <SurveyForm questions={questions} onAnswer={onAnswer} answers={answers} />
          </div>

          <SummaryPanel questions={questions} answers={answers} resetAnswers={resetAnswers} />
        </div>
        <QuestionCreator onCreate={addQuestion} />
      </div>
    </div>
  )
}

export default App
