import React, { useState, useMemo } from 'react';

const QuestionCreator = ({ onCreate }) => {
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('radio');
  const [placeholder, setPlaceholder] = useState('');
  const [options, setOptions] = useState([{ label: '', value: '' }]);

  const canSubmit = useMemo(() => {
    if (!id || !title || !type) return false;
    if (type === 'text') return true;
    return options.every(o => o.label && o.value);
  }, [id, title, type, options]);

  const addOption = () => setOptions(prev => [...prev, { label: '', value: '' }]);
  const removeOption = (index) =>
    setOptions(prev => prev.filter((_, i) => i !== index));

  const updateOption = (index, field, value) => {
    setOptions(prev =>
      prev.map((opt, i) => i === index ? { ...opt, [field]: value } : opt)
    );
  };

  const handleSubmit = () => {
    if (!canSubmit) return;

    const newQuestion = { id, title, description, type };
    if (type === 'text') newQuestion.placeholder = placeholder;
    else newQuestion.options = options;

    onCreate(newQuestion);

    // Reset form
    setId('');
    setTitle('');
    setDescription('');
    setType('radio');
    setPlaceholder('');
    setOptions([{ label: '', value: '' }]);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6">
      <h2 className="text-xl font-semibold mb-4">Добавить новый вопрос</h2>
      <div className="space-y-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="ID вопроса"
          value={id}
          onChange={e => setId(e.target.value)}
        />
        <input
          className="border p-2 rounded w-full"
          placeholder="Заголовок"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          className="border p-2 rounded w-full"
          placeholder="Описание"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <select
          className="border p-2 rounded w-full"
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="radio">radio</option>
          <option value="checkbox">checkbox</option>
          <option value="text">text</option>
          <option value="select">select</option>
        </select>

        {type === 'text' ? (
          <input
            className="border p-2 rounded w-full"
            placeholder="Placeholder"
            value={placeholder}
            onChange={e => setPlaceholder(e.target.value)}
          />
        ) : (
          <>
            {options.map((opt, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Label"
                  value={opt.label}
                  onChange={e => updateOption(i, 'label', e.target.value)}
                />
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Value"
                  value={opt.value}
                  onChange={e => updateOption(i, 'value', e.target.value)}
                />
                {options.length > 1 && (
                  <button
                    className="px-2 py-1 bg-red-100 rounded"
                    onClick={() => removeOption(i)}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              className="px-3 py-1 bg-gray-200 rounded"
              onClick={addOption}
            >
              + Добавить вариант
            </button>
          </>
        )}

        <button
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          Создать вопрос
        </button>
      </div>
    </div>
  );
};

export default QuestionCreator;
