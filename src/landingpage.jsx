import React from "react";
import "./landingpage.css";
import {assets} from "./assets/assets"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function LandingPage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const images = [
        assets.img,
        assets.img1,
        assets.img2,
        assets.img3,
        assets.img4
    ];
  const handlepractice = () => {
    navigate('/ReadingTest');
  }

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get("http://localhost:5000/landing", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUserName(res.data.userName);
      })
      .catch(() => {
        sessionStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  useEffect(() => {
        const imageInterval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(imageInterval);
    }, [images.length]);
  return (
    <div className="lp-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo-circle"></div>
          <h2>IELTS Reading Pro</h2>
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>About Us</li>
        </ul>

        <div className="nav-buttons">
          <div className="dropdown">My Account
          <div className="dropdown-content">{userName}</div>
          </div>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <h1>Ace Your IELTS Reading Exam</h1>
          <p>
            Experience realistic mock tests and detailed performance analysis to
            achieve your target score.
          </p>
          <button className="start-btn" onClick={handlepractice}>Start a Free Practice Test</button>
        </div>

        <div className="hero-right">
          <div>
            <img src={images[currentImage]} alt="exam image" className="img"/>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>Everything you need to succeed</h2>
        <p>
          Our platform is designed to simulate the real IELTS reading test,
          helping you build confidence and improve your skills effectively.
        </p>

        <div className="features-grid">

          <div className="feature-card">
            <div className="icon-box">📄</div>
            <h3>Realistic Mock Tests</h3>
            <p>
              Practice with official-style questions and passages to familiarize
              yourself with the test format.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-box">⚡</div>
            <h3>Instant Scoring & Feedback</h3>
            <p>
              Receive your score immediately, with detailed explanations for
              each answer.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-box">⏱️</div>
            <h3>Timed Test Environment</h3>
            <p>
              Get used to the time pressure of the real exam with our built-in
              timer for every test section.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-box">📊</div>
            <h3>Performance Analytics</h3>
            <p>
              Track your progress, identify weaknesses, and focus your study
              efforts effectively.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
