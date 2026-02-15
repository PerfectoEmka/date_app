import React from "react";
import { useNavigate } from "react-router-dom";
import './style.css'

const MainPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <header className="header">
        <h2 className="main-text">RentApart</h2>
        
        <button className="main-btn"
          onClick={() => navigate("/add_apart_address")}>Добавить квартиру
        </button>
      </header>
      <section className="about-text">
        <h1 style={{ fontSize: "36px", marginBottom: "20px", color: "#b1b1b1ff" }}>О нашем сервисе</h1>
        <p style={{ fontSize: "18px", color: "#b1b1b1ff" }}>
          Добро пожаловать в <strong>RentApart</strong> — инновационную платформу для поиска 
          и управления недвижимостью. Мы верим, что поиск жилья должен быть таким же 
          приятным процессом, как и само новоселье.
        </p>
        <p style={{ fontSize: "18px", color: "#b1b1b1ff" }}>
          Наша миссия — создать прозрачную среду для владельцев квартир и арендаторов. 
          Мы используем современные технологии, чтобы вы могли найти идеальный адрес 
          всего в несколько кликов. Каждый объект в нашей базе проходит тщательную 
          проверку, чтобы гарантировать вам безопасность и комфорт.
        </p>
      </section>

    </div>
  );
};

export default MainPage;