import React, {useContext, useState} from "react";
import StyleContext from "../contexts/StyleContext";
import AchievementCard from "../components/achievementCard/AchievementCard";
import {certifications, asset} from "../portfolio";
import "./PersonalSections.scss";
const technical = [
  "It started with a little curiosity about how websites worked. A few projects, countless browser tabs, and several discoveries later, that curiosity had become a rather permanent part of my life.",
  "There was a time when building an entire application seemed like an extraordinary achievement. Today, building one is familiar territory. Understanding how to architect it well is the more interesting challenge.",
  "My relationship with development has evolved too. From writing everything myself, to discovering what AI could do, to realizing that knowing how to build something and understanding how it works are two very different things.",
  "Now, I find myself increasingly interested in what happens behind the interface — the architecture, the decisions, the trade-offs, and the seemingly invisible pieces that make everything work together.",
  "The funny thing about learning is that every time I think I've figured out a significant portion of computer science, computer science politely introduces me to another entire universe."
];
const personal = [
  "Before technology, there was curiosity. And curiosity, as it turns out, has a rather terrible sense of boundaries.",
  "It took me into finance, somehow landed me at a snooker table, and introduced me to several things I never formally signed up to learn. Watching someone do something interesting has often been enough to send me down an entirely new rabbit hole.",
  "I like learning things simply because I can. Not everything needs a certificate, a syllabus, or a line on my resume.",
  "Technology is the latest destination on that journey, although I suspect this stop is going to be considerably longer than the others. There's an entire universe here, and I've barely finished exploring the neighbourhood.",
  "I've never believed that extraordinary outcomes require extraordinary beginnings. But I do believe they require a willingness to do things that ordinary routines rarely demand.",
  "So I keep learning, questioning, and occasionally volunteering for discomfort.",
  "Comfort zones are lovely places. I just wouldn't want to spend my entire life in one."
];
function StoryCard({title, paragraphs, index, label}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="story-card">
      <div className="story-meta">
        <span>{label}</span>
        <span>0{index + 1}</span>
      </div>
      <div
        className={
          "story-avatar " + (index === 0 ? "avatar-hanging" : "avatar-playful")
        }
      >
        <img
          className={
            "story-photo story-caricature " +
            (index === 0 ? "developer-caricature" : "personal-caricature")
          }
          src={asset(
            index === 0 ? "developer-caricature.png" : "personal-caricature.png"
          )}
          alt={
            index === 0
              ? "Illustration of Riddhika coding"
              : "Playful illustration of Riddhika"
          }
          loading="lazy"
        />
      </div>
      <div className="story-copy">
        <h2>{title}</h2>
        {paragraphs.slice(0, 2).map(p => (
          <p key={p}>{p}</p>
        ))}
        {expanded && (
          <div id={"story-" + index} className="story-extra">
            {paragraphs.slice(2).map(p => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
        <button
          type="button"
          className="story-toggle"
          aria-expanded={expanded}
          aria-controls={expanded ? "story-" + index : undefined}
          onClick={() => setExpanded(v => !v)}
        >
          {expanded ? "View less" : "View more"}{" "}
          <span aria-hidden="true">{expanded ? "↑" : "↗"}</span>
        </button>
      </div>
    </article>
  );
}
export function About() {
  return (
    <>
      <section className="main portfolio-about" id="about">
        <h1 className="skills-heading">About Me</h1>
        <div className="story-grid">
          <StoryCard
            index={0}
            label="The developer"
            title="A Little Curiosity Gone Too Far"
            paragraphs={technical}
          />
          <StoryCard
            index={1}
            label="Beyond the code"
            title="I Refuse to Be Ordinary."
            paragraphs={personal}
          />
        </div>
      </section>
    </>
  );
}
export function Certifications() {
  const {isDark} = useContext(StyleContext);
  return (
    <>
      <section className="main" id="certifications">
        <h1 className="skills-heading">Learning Beyond the Syllabus</h1>
        {[
          ["Technical Certifications", certifications.slice(0, 5)],
          ["Business & Management Certifications", certifications.slice(5)]
        ].map(([label, cards]) => (
          <div className="cert-group" key={label}>
            <h2 className="cert-group-heading">{label}</h2>
            <div className="achievement-cards-div">
              {cards.map(c => (
                <AchievementCard
                  key={c.title}
                  isDark={isDark}
                  cardInfo={{
                    title: c.title,
                    description: c.subtitle,
                    footer: c.footerLink
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
export function Articles() {
  return (
    <>
      <section className="main portfolio-about" id="blogs">
        <h1 className="skills-heading">Thinking Out Loud</h1>
        <p>
          Not everything I learn ends up in a GitHub repository. Some things are
          worth writing about.
        </p>
        <div className="article-list">
          {[
            {
              title:
                "Hashing, Properly Understood (for developers who’ve moved past the basics)",
              date: "April 26, 2026",
              image: "hashingproperly.png",
              url: "https://www.linkedin.com/pulse/hashing-properly-understood-developers-whove-moved-past-paliwal-txoqc"
            },
            {
              title:
                "Your App Is Lying to You About Security — Unless It Understands This",
              date: "April 2, 2026",
              image: "securityarticle.png",
              url: "https://www.linkedin.com/pulse/your-app-lying-you-security-unless-understands-riddhika-paliwal-uqvkc"
            }
          ].map(a => (
            <article key={a.url}>
              <img
                className="article-cover"
                src={asset(a.image)}
                alt=""
                loading="lazy"
              />
              <div className="article-copy">
                <h2>{a.title}</h2>
                <p>{a.date} · LinkedIn</p>
                <a
                  className="story-toggle"
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read article ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
