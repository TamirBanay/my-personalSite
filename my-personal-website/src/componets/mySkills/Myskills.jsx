import React from "react";
import "./MySkills.css";
import backendImg from "./skillsImages/backendImg.png";
import frontendImg from "./skillsImages/fronendImg.png";
import programingImg from "./skillsImages/programingImg.png";

function MySkills() {
  return (
    <div className="mySkills-main">
      <div className="mySkills-main-title">
        My <span className="name-color">Skills</span>
      </div>

      <div className="boxs">
        <div className="mySkills-boxs">
          <img className="mySkills-img" src={frontendImg} />
          <div className="mySkills-title">BackEnd</div>
          <div className="mySkills-list">
            <li>C# / .NET</li>
            <li>TYPESCRIPT</li>
            <li>REST & MICROSERVICES</li>
            <li>KAFKA / RABBITMQ</li>
            <li>REDIS</li>
            <li>POSTGRESQL / MONGODB / CLICKHOUSE</li>
          </div>
        </div>
        <div className="mySkills-boxs">
          <img className="mySkills-img" src={backendImg} />
          <div className="mySkills-title">FrontEnd</div>
          <div className="mySkills-list">
            <li>ANGULAR</li>
            <li>REACT</li>
            <li>SIGNALR</li>
            <li>HTML / CSS</li>
          </div>
        </div>
        <div className="mySkills-boxs">
          <img className="mySkills-img" src={programingImg} />
          <div className="mySkills-title">Cloud & Tools</div>
          <div className="mySkills-list">
            <li>GCP</li>
            <li>KUBERNETES / HELM</li>
            <li>CI/CD</li>
            <li>DATADOG</li>
            <li>CURSOR / COPILOT / CLAUDE</li>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MySkills;
