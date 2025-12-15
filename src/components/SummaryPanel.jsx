import React from 'react';

const SummaryPanel = ({answers, questions, resetAnswers}) => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Ваши ответы</h2>
      <div className="space-y-3">
        {questions.map((question) => (
          <div key={question.id} className="border rounded-lg p-3">
            <div className="text-sm text-gray-500">{question.title}</div>
            <div className="font-medium">
              {Array.isArray(answers[question.id]) ? answers[question.id].join(', ') : (answers[question.id] ?? '—')}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={resetAnswers}
        className="mt-6 px-4 py-2 rounded bg-gray-100 hover:bg-gray-200"
      >
        Сбросить ответы
      </button>
    </div>
  );
};

export default SummaryPanel;