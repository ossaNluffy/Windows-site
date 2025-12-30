import React from "react";
import "./Preloader.css";

const Preloader = () => {
  return (
    <div className="preloader">
      <div className="logo-container">
        <svg
          className="react-logo"
          width="100"
          height="100"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Кольца React */}
          <circle className="circle" cx="50" cy="50" r="45" />
          <ellipse className="ellipse" cx="50" cy="50" rx="35" ry="15" transform="rotate(60 50 50)" />
          <ellipse className="ellipse" cx="50" cy="50" rx="35" ry="15" transform="rotate(-60 50 50)" />
          <ellipse className="ellipse" cx="50" cy="50" rx="35" ry="15" />
          {/* Центральная точка */}
          <circle className="dot" cx="50" cy="50" r="5" />
        </svg>

        {/* Текст "WEB-G" */}
        <div className="webg-text">zamokEkspert.ru</div>
      </div>
    </div>
  );
};

export default Preloader;
