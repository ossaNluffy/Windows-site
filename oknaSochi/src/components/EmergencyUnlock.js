import React from "react";
import "../styles.css";
import lockImage from "../assets/main.png"; 

const EmergencyUnlock = () => {
  return (
    <section className="emergency-unlock">
      <div className="emergency-content">
        <h2>Быстрый ремонт пластиковых окон — без стресса и ожиданий.</h2>
        <p>
          Мы оперативно устраняем любые неисправности пластиковых окон в квартирах, офисах и частных домах.<br />
          Наши мастера приезжают уже через 60 минут после заявки, быстро находят источник проблемы и устраняют его — без лишнего шума и ожиданий.<br />
          Если окно не закрывается, заедает ручка или дует — не откладывайте:
          <span className="highlight"> просто позвоните нам.</span> Приедем, починим — и всё снова будет как надо.
        </p>

        <p className="contact-info">
          <strong>Телефон: </strong>
          <a href="tel:+78622338465" className="highlight">+7 (862) 233-84-65</a><br />
          <strong>Адрес: </strong>Гастелло 30А, корпус 2
        </p>
      </div>
      <img src={lockImage} alt="Ремонт окон" className="emergency-image" />
    </section>
  );
};

export default EmergencyUnlock;
