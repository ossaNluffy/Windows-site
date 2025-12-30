import React, { useState, useEffect, } from "react";
import { useRef } from "react";
import HowWeWork from "./components/HowWeWork";
import Main from "./components/Main";
import AboutUs from "./components/AboutUs";
import WhyUs from "./components/WhyUs";
import EmergencyUnlock from "./components/EmergencyUnlock";
import Contacts from "./components/Contacts";
import FloatingContacts from "./components/FloatingContacts";
import Header from "./components/Header";
import MosquitoNets from "./components/MosquitoNets";
import WindowRepair from "./components/WindowRepair";




function App() {
  const mosquitoRef = useRef(null);
  const windowRepairRef = useRef(null);

  const sectionRefs = {
    mosquitoNets: mosquitoRef,
    windowRepair: windowRepairRef,
  };

  const handleIndicatorClick = (target) => {
    sectionRefs[target]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const scrollToHash = () => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };

      // Подождем 1 кадр, чтобы DOM успел отрисоваться
      requestAnimationFrame(() => {
        setTimeout(scrollToHash, 100); // можно увеличить до 300 если будет мигать
      });
    }
  }, []);


  return (
    <div className="App">
      <Header />
      <FloatingContacts />
      <Main onIndicatorClick={handleIndicatorClick} />
      <EmergencyUnlock />
      <HowWeWork />
      <WindowRepair ref={windowRepairRef} />
      <MosquitoNets ref={mosquitoRef} />
      <WhyUs />
      <AboutUs />
      <Contacts />
    </div>
  );
}



export default App;
