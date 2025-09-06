import React, { useState } from "react";
import { createMCQ } from "../services/mcqService";
import Swal from "sweetalert2";
import Loader from "../components/Loader";

export default function MCQCreate() {
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [marks, setMarks] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleOptionChange = (idx, val) => {
    const copy = [...options];
    copy[idx] = val;
    setOptions(copy);
  };

  const handleAddOption = () => setOptions((prev) => [...prev, ""]);
  const handleRemoveOption = (idx) =>
    setOptions((prev) => prev.filter((_, i) => i !== idx));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        questionText,
        options: options.map((o) => ({ text: o })),
        correctOptionIndex: correctIndex,
        marks,
      };
      await createMCQ(payload);
      Swal.fire("OK", "MCQ created", "success");
      setQuestionText("");
      setOptions(["", "", "", ""]);
      setCorrectIndex(0);
      setMarks(1);
    } catch (err) {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Create failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl mb-4">Create MCQ</h2>
      <form onSubmit={submit} className="space-y-4 bg-white p-4 rounded shadow">
        {/* <textarea
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="Question text"
          className="w-full p-2 border"
          rows={4}
        /> */}
        <textarea
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="પ્રશ્ન લખો"
          className="w-full p-2 border gujarati-text"
          rows={4}
        />
        <div>
          <label className="block font-medium">Options</label>
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2 my-2">
              <input
                type="radio"
                checked={correctIndex === i}
                onChange={() => setCorrectIndex(i)}
              />
              <input
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                className="flex-1 p-2 border"
                placeholder={`Option ${i + 1}`}
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() => handleRemoveOption(i)}
                  className="text-red-600"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddOption}
            className="text-blue-600"
          >
            Add Option
          </button>
        </div>
        <div>
          <label>Marks</label>
          <input
            type="number"
            value={marks}
            min={0}
            onChange={(e) => setMarks(Number(e.target.value))}
            className="p-2 border w-24"
          />
        </div>
        <div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading ? <Loader /> : "Create MCQ"}
          </button>
        </div>
      </form>
    </div>
  );
}
