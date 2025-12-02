import React, { useEffect, useState } from "react";
import "./readingresult.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ReadingResult() {
  const navigate = useNavigate();
  const token =  sessionStorage.getItem("token");
  const [result, setResult] = useState(null);

  useEffect (() => {
      axios
      .get("http://localhost:5000/get-reading-result", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setResult(res.data);   
      })
      .catch(() => {
        sessionStorage.removeItem("token");
        navigate("/login");
      });
      }, [navigate]);

      if (!result) {
        return (
          <h2 style={{ textAlign: "center", marginTop: "50px" }}>
            Loading Results...
          </h2>
        );
      }


  const {
    band_score,
    correct,
    total,
    time_taken,
    accuracy,
    passage_breakdown
  } = result;

  return (
    <div className="reading-result-layout">
    <div className="reading-info-panel">
      <h2>IELTS Reading</h2>
      <p>
        The IELTS Reading test evaluates your ability to understand academic
        texts, identify key information, and interpret details.
      </p>

      <h3>Tips</h3>
      <ul>
        <li>Skim the passage first.</li>
        <li>Look for keywords & synonyms.</li>
        <li>Read questions before reading the passage.</li>
        <li>Manage your time effectively.</li>
      </ul>
    </div>
    <div className="result-container">

      <h1 className="result-title">Your IELTS Reading Result</h1>
      <p className="subtitle">Great work! You're on the right track.</p>

      <div className="top-summary">

        <div className="band-circle">
          <svg className="circle-svg">
            <circle className="bg-ring" cx="50%" cy="50%" r="70"></circle>
            <circle
              className="progress-ring"
              cx="50%"
              cy="50%"
              r="70"
              style={{
                strokeDashoffset: `calc(440 - (440 * ${band_score}) / 9)`
              }}
            ></circle>
          </svg>
          <div className="circle-text">
            <h2>{band_score}</h2>
            <span>Band Score</span>
          </div>
        </div>

        <div className="info-card">
          <h3>Correct Answers</h3>
          <p className="info-value">{correct}/{total}</p>
        </div>

        <div className="info-card">
          <h3>Time Taken</h3>
          <p className="info-value">{time_taken}</p>
        </div>

        <div className="info-card">
          <h3>Overall Accuracy</h3>
          <p className="info-value">{accuracy}%</p>
        </div>

      </div>

      <div className="performance-box">
        <h2>Performance by Passage</h2>

        {passage_breakdown.map((p, index) => (
          <div key={index} className="passage-row">
            <span className="passage-label">Passage {p.passage}</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${(Number(p.correct) / Number(p.total)) * 100}%`,
                  background: "#000000ff"
                }}
              ></div>
            </div>
            <span className="passage-score">{p.correct}/{p.total}</span>
          </div>
        ))}
      </div>

      <div className="whats-next">
        <h2>What's Next?</h2>
        <p>Keep up the momentum. Try another test and continue improving!</p>
        <button className="try-test-btn" onClick={() => navigate("/landingpage")}>Try Another Test</button>
      </div>

      <footer className="footer">
        <span>© 2024 IELTS Practice. All rights reserved.</span>
      </footer>

    </div>
    </div>
  );
}
