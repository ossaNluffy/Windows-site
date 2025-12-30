import React from "react";
import "../styles.css";
import masterPhoto from "../assets/masters.png";

const AboutUs = () => {
  return (
    <section className="about-us" id="about-us">
      <h2 className="about-title">О НАС — «СочиОкна»</h2>

      {/* Блок с преимуществами */}
      <div className="advantages">
        <div className="advantage">
          <span>25+ ЛЕТ</span>
          <p>Опыт работы с окнами в Сочи</p>
        </div>
        <div className="advantage">
          <span>15 000+</span>
          <p>Довольных клиентов по всему краю</p>
        </div>
        <div className="advantage">
          <span>ГАРАНТИЯ</span>
          <p>И официальный чек</p>
        </div>
        <div className="advantage">
          <span>ПРОФИ ОСНАСТКА</span>
          <p>Работаем современным оборудованием</p>
        </div>
      </div>

      {/* Блок с фото и текстом */}
      <div className="about-content">
        <div className="about-text">
          <p>
            <strong>Компания «СочиОкна» в Сочи работает с 1999 года.</strong> Мы специализируемся на ремонте и обслуживании пластиковых окон, <strong>регулировке створок, замене стеклопакетов</strong> и установке <strong>москитных сеток всех видов</strong>.
          </p>
          <p>
            Мы также устраняем <strong>продувание и проблемы с фурнитурой</strong>, заменяем уплотнители и утепляем окна под ключ.
          </p>
          <p>
            <span className="highlight">🛠 Выезд мастера возможен в течение 1 часа по Сочи и пригороду. Работаем ежедневно.</span>
          </p>
        </div>
        <img src={masterPhoto} alt="Мастер по окнам в Сочи" className="master-photo" />
      </div>
    </section>
  );
};

export default AboutUs;
