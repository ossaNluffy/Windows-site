import React from "react";
import "../styles.css";
import lockImage from "../assets/mainBlock.jpg"; // Картинка замка

const EmergencyUnlock = () => {
  return (
    <section className="emergency-unlock">
      <div className="emergency-content">
        <h2>Быстрый ремонт пластиковых окон — без стресса и ожиданий.</h2>
        <p>
          Мы быстро устраняем любые неисправности пластиковых окон в квартирах, офисах и частных домах.<br />
          Наши специалисты приезжают уже через 60 минут после заявки, оперативно находят источник поломки и устраняют его — без лишнего шума и суеты..<br />
          

          Если окно не закрывается, заедает ручка или сквозит — не откладывайте.<span className="highlight"> просто позвоните нам.</span>. Приедем, починим, и всё снова будет работать как надо.
        </p>

        <a href="tel:+79654757788" className="highlight">+7 (965) 475-77-88</a>

      </div>
      <img src={lockImage} alt="Открытие замка" className="emergency-image" />
    </section>
  );
};

export default EmergencyUnlock;
