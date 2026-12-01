import React from "react";
import "./Experience.css";

const items = [
  {
    title: "Full-Stack Developer (Backend-Oriented)",
    place: "LSports",
    dates: "Aug 2024 – Present",
    description:
      "Global provider of real-time sports data and risk-management products for bookmakers and media.",
    bullets: [
      "Optimized production database queries across the Coverage Hub, Settlements and Livescore APIs, reducing latency by up to 82% (5.1s → 0.9s).",
      "Led the Webhook Dispatcher: consumes Kafka events, renders templates and delivers them reliably over HTTP to customers, with retries and delivery analytics.",
      "Extended production .NET microservices and built REST APIs; wrote HLD/LLD designs, API contracts and domain models.",
      "Worked with Kafka, RabbitMQ and Redis on top of MongoDB, PostgreSQL and ClickHouse.",
      "Developed Angular and React features with SignalR live updates.",
      "Ran services on GCP/GKE with Helm, CI/CD and Datadog APM; built reusable AI development workflows through MCP.",
    ],
  },
  {
    title: "B.Sc. Computer Science",
    place: "Sapir Academic College",
    dates: "2020 – 2023",
  },
  {
    title: "Instructor",
    place: "Lotar – Counter-Terror Warfare School",
    dates: "2012 – 2015",
  },
];

function Experience() {
  return (
    <div className="main-experience" id="main-experience">
      <div className="experience-main-title">
        My <span className="name-color">Experience</span>
      </div>
      <div className="experience-list">
        {items.map((item, index) => (
          <div className="experience-card" key={index}>
            <div className="experience-header">
              <div>
                <div className="experience-title">{item.title}</div>
                <div className="experience-place">{item.place}</div>
              </div>
              <div className="experience-dates">{item.dates}</div>
            </div>
            {item.description && (
              <div className="experience-description">{item.description}</div>
            )}
            {item.bullets && (
              <ul className="experience-bullets">
                {item.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
