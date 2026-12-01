import React from "react";
import "./AboutMe.css";
import myCV from "../intro/Tamir_Banay_CV.pdf";
import myimgBlue from "../../images/myimgBlue.png";
function AboutMe() {
  return (
    <div className="aboutMe-main">
      <img className="aboutMe-img" src={myimgBlue} />
      <div className="aboutMe-text">
        <div className="aboutMe-text-title">
          About <span className="name-color">Me</span>
        </div>
        <div className="aboutMe-text-description">
          I'm a backend-oriented Full-Stack Developer with 2+ years at LSports,
          a global provider of real-time sports data. I own features end to end:
          event-driven microservices on Kafka and RabbitMQ, REST APIs, query
          optimization, GCP/Kubernetes deployments, and real-time Angular/React
          UI over SignalR.
        </div>
        <div className="aboutMe-text-description-sec">
          I cut latency on core APIs by up to 82%, led our Webhook Dispatcher
          service, and use AI tooling (Cursor, MCP-based workflows) daily to
          ship faster. B.Sc. in Computer Science from Sapir Academic College.
        </div>
        <div className="button-cv-aboutme">
          <a href={myCV} download="Tamir Banay CV.pdf">
            <button className="aboutMe-text-button">Download CV</button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
