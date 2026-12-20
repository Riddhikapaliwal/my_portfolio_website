import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {asset, contactInfo} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  return (
    <>
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a
                    className="contact-detail"
                    href={"tel:" + contactInfo.number}
                  >
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}
              <a
                className="contact-detail-email"
                href={"mailto:" + contactInfo.email_address}
              >
                {contactInfo.email_address}
              </a>
              <br />
              <br />
              <SocialMedia />
              <div className="contact-voice">
                <h2>A voice behind the code.</h2>
                <p>A little note from me, in my own voice.</p>
                <audio
                  controls
                  preload="none"
                  aria-label="A personal voice note from Riddhika"
                  src={asset("voice-note.m4a")}
                />
              </div>
            </div>
          </div>
          <div className="contact-image-div">
            <img
              className="contact-caricature"
              src={asset("contact-caricature.png")}
              alt="Illustrated portrait of Riddhika"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
}
