import React, { useEffect, useState } from "react";
import axios from "axios";
import "./readingtest.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ReadingTest() {
  const [passages, setPassages] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [options, setOptions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [activePassage, setActivePassage] = useState(1); 
  const  navigate = useNavigate();

  const handleSelect = (q, value) => {
    setAnswers({ ...answers, [q]: value });
  };

  const submitTest = () => {
  const total = questions.length;
  const answered = Object.keys(answers).length;

  // ❌ NOT ALL ANSWERED → Show warning + STOP submission
  if (answered < total) {
    toast.warning(
      `You have answered ${answered} out of ${total} questions. Please answer all questions before submitting.`,
      { position: "top-center", autoClose: 4000 }
    );
    return; // ← STOP HERE
  }

  // ✔ ALL ANSWERED → Submit
  axios.post(
    "http://localhost:5000/submit-reading-test",
    { answers: answers },
    {
      headers: {
        Authorization: "Bearer " + sessionStorage.getItem("token")
      }
    }
  )
  .then((res) => {
    toast.success("Test submitted successfully!", {
      position: "top-center",
      autoClose: 3000,
    });
    navigate("/readingresult");
  })
  .catch((err) => console.error(err));
};


  const nextPassage = () => {
    if (activePassage < passages.length) {
      setActivePassage(activePassage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevPassage = () => {
    if (activePassage > 1) {
      setActivePassage(activePassage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/reading-test")
      .then((res) => {
        setPassages(res.data.passages);
        setQuestions(res.data.questions);
        setOptions(res.data.options);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="test-container">
      <ToastContainer theme="colored" />

      {/* HEADER */}
      <header className="test-header">
        <div className="header-left">
          <h2>IELTS™</h2>
          <span className="test-id">Test taker ID</span>
        </div>
        <div className="header-right">
          <span className="icon">📶</span>
          <span className="icon">🔔</span>
          <span className="icon">☰</span>
        </div>
      </header>

      {/* PART TITLE */}
      <div className="part-title">
        <b>Passage {activePassage}</b>
        <div className="progress-bar-container">
        <div className="progress-bar-filler" style={{ width: `${activePassage*35}%` }}>
        </div>
      </div>
      <p>Read the text and answer the questions.</p>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* LEFT SIDE: PASSAGE */}
        <div className="left-pane">
          {passages
            .filter((p) => p.passage_id === activePassage)
            .map((p) => (
              <div key={p.passage_id}>
                <h2>{p.title}</h2>
                <p>{p.content}</p>
              </div>
            ))}
        </div>

        <div className="divider"></div>

        {/* RIGHT SIDE: QUESTIONS */}
        <div className="right-pane">
          {questions
            .filter((q) => q.passage_id === activePassage)
            .map((q) => (
              <div key={q.question_id} className="question-block">

                <p>
                  {q.question_id}. {q.question_text}
                </p>

                {/* TFNG QUESTIONS (Passage 1) */}
                {q.question_type === "TFNG" && (
                  <>
                    <label>
                      <input
                        type="radio"
                        name={`q${q.question_id}`}
                        onChange={() => handleSelect(q.question_id, "TRUE")}
                      />
                      TRUE
                    </label>

                    <label>
                      <input
                        type="radio"
                        name={`q${q.question_id}`}
                        onChange={() => handleSelect(q.question_id, "FALSE")}
                      />
                      FALSE
                    </label>

                    <label>
                      <input
                        type="radio"
                        name={`q${q.question_id}`}
                        onChange={() => handleSelect(q.question_id, "NOT GIVEN")}
                      />
                      NOT GIVEN
                    </label>
                  </>
                )}

                {/* MCQ QUESTIONS (Passage 2) */}
                {q.question_type === "MCQ" &&
                  options
                    .filter((o) => o.question_id === q.question_id)
                    .map((o) => (
                      <label key={o.option_id}>
                        <input
                          type="radio"
                          name={`q${q.question_id}`}
                          value={o.option_text}
                          onChange={(e) => handleSelect(q.question_id, e.target.value)}
                        />
                        <span>{o.option_label}. {o.option_text}</span>
                      </label>
                    ))}
              </div>
            ))}
        </div>
      </div>
      {activePassage === passages.length ? (
      <div>
      <div className="submit-container">
        <button className="submit-btn" onClick={submitTest}>
          Submit Test
        </button>
      </div>
      <div className="prev">
          <button className="nav-btn" onClick={prevPassage}>Previous</button>
      </div>
      </div>
    ) : (
      <div className="footer-nav">
        <button className="nav-btn" onClick={prevPassage}>Previous</button>
        <button className="nav-btn" onClick={nextPassage}>Next</button>
      </div>
    )}
 </div>
  );
}
