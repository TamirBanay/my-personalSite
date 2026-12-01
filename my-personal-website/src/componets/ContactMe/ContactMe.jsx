import React from "react";
import "./ContactMe.css";
import { useState } from "react";
import LinkedinIcon from "../../images/icons/linkedinIcon.png";
import linkedinIconHover from "../../images/icons/linkedinIconHover.png";
import gitHubIcon from "../../images/icons/gitHubIcon.png";
import gitHubIconHover from "../../images/icons/gitHubIconHover.png";
import mailIcon from "../../images/icons/mailIcon.png";
import mailIconHover from "../../images/icons/mailIconHover.png";
function ContactMe() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("missing");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/banay9329@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: "New message from your personal website",
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && String(data.success) !== "false") {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };
  const [currentGitHubIcon, setCurrentGitHubIcon] = useState(gitHubIcon);
  const [currentMailIcon, setCurrentMailIcon] = useState(mailIcon);
  const [currentLinkedinIcon, setCurrentIcon] = useState(LinkedinIcon);

  const moveToLinkEdin = () => {
    window.location.href = "https://www.linkedin.com/in/tamir-banay-0436b31b2/";
  };
  const moveToMail = () => {
    window.location.href = "mailto:banay9329@gmail.com";
  };
  const moveToGithub = () => {
    window.location.href = "https://github.com/TamirBanay";
  };

  const handleMouseEnter = () => {
    setCurrentIcon(linkedinIconHover);
  };

  const handleMouseLeave = () => {
    setCurrentIcon(LinkedinIcon);
  };
  const handleGitHubMouseEnter = () => {
    setCurrentGitHubIcon(gitHubIconHover);
  };

  const handleGitHubMouseLeave = () => {
    setCurrentGitHubIcon(gitHubIcon);
  };

  const handleMailMouseEnter = () => {
    setCurrentMailIcon(mailIconHover);
  };

  const handleMailMouseLeave = () => {
    setCurrentMailIcon(mailIcon);
  };
  return (
    <div className="main-ContactMe">
      <div className="ContactMe-title">
        Contact <span className="name-color"> Me</span>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="ContactMe-inputs">
          <label>
            Name
            <input
              name="Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              className="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
        </div>
        <button
          className="send-button"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        {status === "sent" && (
          <div className="form-status form-status-ok">
            Thanks! Your message was sent.
          </div>
        )}
        {status === "missing" && (
          <div className="form-status form-status-error">
            Please fill in your name, email and message.
          </div>
        )}
        {status === "error" && (
          <div className="form-status form-status-error">
            Something went wrong. Please email me at banay9329@gmail.com.
          </div>
        )}
      </form>
      <div className="iconsAndCopyright">
        <div className="icons">
          <img
            className="image-icon-git"
            src={currentGitHubIcon}
            onMouseEnter={handleGitHubMouseEnter}
            onMouseLeave={handleGitHubMouseLeave}
            onClick={moveToGithub}
          />
          <img
            className="image-icon-Linkedin"
            src={currentLinkedinIcon}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={moveToLinkEdin}
          />
          <img
            className="image-icon-mail"
            src={currentMailIcon}
            onMouseEnter={handleMailMouseEnter}
            onMouseLeave={handleMailMouseLeave}
            onClick={moveToMail}
          />
        </div>
        <div className="Copyright">Tamir Banay 2026</div>
      </div>
    </div>
  );
}

export default ContactMe;
