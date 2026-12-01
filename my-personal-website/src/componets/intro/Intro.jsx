import React from "react";
import myImg from "../../images/newImg.png";
import myImgMobile from "../../images/newImgMobile.png";
import "./Intro.css";
import { useEffect } from "react";
import myCV from "./Tamir_Banay_CV.pdf";

import { useRecoilState } from "recoil";
import { _screenSize } from "../../services/atom";
function Intro() {
  const [screenSize, setScreenSize] = useRecoilState(_screenSize);

  const updateScreenSize = () => {
    const newWidth =
      window.innerWidth ||
      document.documentElement.clientWidth ||
      document.body.clientWidth;
    setScreenSize(newWidth);
  };
  const moveToMail = () => {
    window.location.href = "mailto:banay9329@gmail.com";
  };

  useEffect(() => {
    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);
  return (
    <div className="main-intro">
      <div className="text-left">
        <div className="titels">Full-Stack Developer (Backend-Oriented)</div>
        <div className="all-text">
          <div className="first-text">
            Hello, my name is <span className="name-color">Tamir Banay</span>
          </div>
          <div className="about-intro">
            Backend-oriented Full-Stack Developer at LSports, building
            real-time, event-driven systems in C#/.NET and TypeScript, with
            Kafka, microservices and GCP/Kubernetes.
            <div className="intro-mail" onClick={moveToMail}>
              Email: <span className="name-color">banay9329@gmail.com</span>{" "}
            </div>
            <div className="intro-mail">
              Phone:{" "}
              <a href="tel:+972525908415" className="name-color">
                052-590-8415
              </a>
            </div>
          </div>

          <div className="buttons">
            <a href={myCV} download="Tamir Banay CV.pdf">
              <button className="cvButton">Download CV</button>
            </a>
            <a href="https://www.linkedin.com/in/tamir-banay-0436b31b2/">
              <button type="" className="linkedinButton">
                LinkedIn
              </button>
            </a>
          </div>
        </div>
      </div>
      <img className="img-rigth" src={screenSize > 480 ? myImg : myImgMobile} />
    </div>
  );
}

export default Intro;
