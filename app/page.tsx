"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Menu,
  Moon,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";

const themes = [
  { name: "Dark Empire", value: "empire" },
  { name: "Cyber Purple", value: "purple" },
  { name: "Neon Blue", value: "blue" },
  { name: "Blood Red", value: "red" },
  { name: "Emerald", value: "green" },
  { name: "Golden", value: "gold" },
  { name: "Ice White", value: "ice" },
  { name: "Midnight", value: "midnight" },
];

const contacts = [
  { label: "+923468616487", number: "" },
  { label: "+923175289756", number: "" },
  { label: "+923438673242", number: "" },
  { label: "+923478936242", number: "" },
  { label: "+923053609695", number: "" },
];

const mindsetLines = [
  "Build your own identity. Never depend on someone else's approval.",
  "Knowledge creates power. Discipline gives that power direction.",
  "Stay focused on your mission. Let your work speak for you.",
  "The real empire is built through skills, patience and consistency.",
];

const videoOne =
  "https://player.cloudinary.com/embed/?cloud_name=y8wpmsyp&public_id=VID-20261222-WA0050&autoplay=true&muted=true&controls=true";

const videoTwo =
  "https://player.cloudinary.com/embed/?cloud_name=y8wpmsyp&public_id=VID-20261222-WA0049&autoplay=true&muted=true&controls=true";

export default function HomePage() {
  const [theme, setTheme] = useState("empire");
  const [intro, setIntro] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  async function copyNumber(number: string, label: string) {
    if (!number) {
      alert("Add a public contact number in app/page.tsx first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(number);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      alert("Copy failed. Please copy the number manually.");
    }
  }

  function enterWebsite() {
    setIntro(false);
  }

  return (
    <main className="site-shell">
      {/* INTRO SCREEN */}
      {intro && (
        <section className="intro-screen">
          <div className="intro-orbit orbit-one" />
          <div className="intro-orbit orbit-two" />

          <div className="intro-content">
            <div className="intro-symbol">
              <Zap size={34} />
            </div>

            <p className="intro-small">POWERED BY</p>

            <h1 className="intro-title">DARK EMPIRE</h1>

            <div className="intro-line" />

            <p className="intro-subtitle">FATHER OF YATTEM SAQIB DEVP</p>

            <button className="enter-button" onClick={enterWebsite}>
              ENTER THE EMPIRE <ArrowRight size={18} />
            </button>

            <p className="intro-note">
              A world of DARK EMPIRE To Update Software of Yattem Tatty
            </p>
          </div>
        </section>
      )}

      {/* NAVIGATION */}
      <header className="navbar">
        <Link href="/" className="brand">
          <span className="brand-icon"><Zap size={20} /></span>
          <span>DARK <b>EMPIRE</b></span>
        </Link>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#mindset" onClick={() => setMenuOpen(false)}>Mindset</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <div className="theme-control">
            <Moon size={16} />
            <select
              aria-label="Choose website theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              {themes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <button
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" />
            THE OFFICIAL DIGITAL REALITY OF YATTEM
          </div>

          <h1>
            WELCOME IN THE
            <span className="gradient-text"> ERA OF DARK EMPIRE</span>
          </h1>

          <p className="hero-description">
            Empire is the Father of YATTEM SAQIB.
            A BEAUTIFUL JOURNEY OF SAQIB & SALLU 
            YATTEM BY DARK EMPIRE × SILENT NINJA 
          </p>

          <div className="hero-buttons">
            <a href="#about" className="primary-button">
              EXPLORE TO MY YATTEM SON<ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              CONTACT <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>IDENTITY</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>POSSIBILITIES</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>DEDICATION</span>
            </div>
          </div>
        </div>

        <div className="hero-side-text">DARK EMPIRE • EST. IN AMBITION</div>
      </section>

      {/* FIRST VIDEO */}
      <section className="section video-section">
        <div className="section-heading">
          <span className="section-kicker">01 / VISUAL EXPERIENCE</span>
          <h2>ENTER THE <span className="gradient-text">WORLD</span></h2>
          <p>A visual introduction to the My Yattem Son Saqib .</p>
        </div>

        <div className="video-frame">
          <div className="video-topbar">
            <span><span className="live-dot" /> DARK EMPIRE PLAYER</span>

            <button
              className="sound-button"
              onClick={() => setSoundOn(!soundOn)}
              title="Reload video with audio setting"
            >
              {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
              {soundOn ? "Audio requested" : "Enable audio"}
            </button>
          </div>

          <iframe
            key={soundOn ? "audio" : "muted"}
            src={
              soundOn
                ? videoOne.replace("muted=true", "muted=false")
                : videoOne
            }
            title="Dark Empire introduction video"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="eager"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="section-kicker">02 / PERSONAL PROFILE</span>
          <h2>WHO IS <span className="gradient-text">YATTEM SAQIB?</span></h2>
          <p>JISKA FATHER EMPIRE HY OR TATTA DEVP BNA PHIRTA</p>
        </div>

        <article className="profile-card">
          <div className="profile-decoration profile-decoration-one" />
          <div className="profile-decoration profile-decoration-two" />

          <div className="profile-icon">
            <Sparkles size={32} />
          </div>

          <span className="profile-label">YATTEM TATTY CHUK / DEVELOPER</span>

          <h3> EMPIRE KA YATTEM BACHA SAQIB</h3>

          <p className="profile-quote">
            BAP EMPIRE BACHA SAQIB.
          </p>

          <div className="profile-details">
            <div className="detail-item">
              <span>NAME</span>
              <strong>KHUSRA_Saqib</strong>
            </div>

            <div className="detail-item">
              <span>SKILL</span>
              <strong>Chopa Master</strong>
            </div>

            <div className="detail-item">
              <span>PASSION</span>
              <strong> Empire or Ninja ka Andr lana</strong>
            </div>

            <div className="detail-item">
              <span>INSPIRATION</span>
              <strong>Dark Empire</strong>
            </div>
          </div>

          <div className="profile-bottom">
            <span className="live-dot" />
            CREATIVITY NEVER STOPS
          </div>
        </article>
      </section>

      {/* MINDSET */}
      <section className="section mindset-section" id="mindset">
        <div className="section-heading">
          <span className="section-kicker">03 / THE PHILOSOPHY</span>
          <h2>ALWAYS ON <span className="gradient-text">TOP</span></h2>
          <p>Empire × Ninja behind the mindset.</p>
        </div>

        <div className="mindset-grid">
          {mindsetLines.map((line, index) => (
            <article className="mindset-card" key={line}>
              <span className="mindset-number">
                0{index + 1}
              </span>
              <div className="mindset-icon"><Zap size={21} /></div>
              <p>{line}</p>
              <div className="card-bottom-line" />
            </article>
          ))}
        </div>
      </section>

      {/* SECOND VIDEO */}
      <section className="section video-section second-video">
        <div className="section-heading">
          <span className="section-kicker">04 / MORE FROM THE EMPIRE</span>
          <h2>BEYOND THE <span className="gradient-text">ORDINARY</span></h2>
          <p>Another part of the Dark Empire experience.</p>
        </div>

        <div className="video-frame">
          <div className="video-topbar">
            <span><span className="live-dot" />YATTEM KI VIDEO</span>
            <span className="video-status">VIDEO 02</span>
          </div>

          <iframe
            src={videoTwo}
            title="Dark Empire second video"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span className="section-kicker">05 /CHECK NUMBER OUT</span>
          <h2>PERMANENT OUT <span className="gradient-text">BY EMPIRE</span></h2>
          <p>KHUSRY KY ALL NUMBERS PERMANENT OUT BY EMPIRE WITH PROF.</p>
        </div>

        <div className="contact-grid">
          {contacts.map((contact, index) => (
            <article className={`contact-card contact-${index + 1}`} key={contact.label}>
              <div className="contact-icon">
                <span>0{index + 1}</span>
              </div>

              <div className="contact-info">
                <span>{contact.label}</span>
                <strong>
                  {contact.number || "Public contact not added"}
                </strong>
              </div>

              <button
                className="copy-button"
                onClick={() => copyNumber(contact.number, contact.label)}
                aria-label={`Copy ${contact.label}`}
              >
                {copied === contact.label
                  ? <Check size={18} />
                  : <Copy size={18} />}
                <span>{copied === contact.label ? "COPIED" : "COPY"}</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* URDU QUOTE */}
      <section className="section urdu-section">
        <div className="urdu-card" dir="rtl">
          <span className="urdu-mark">❝</span>
          <p>
          امپائر سے الجھنا ہے تو برداشت کرنا سیکھو پہلے پھر میدان میں آؤ
          </p>
          <span className="urdu-mark urdu-end">❞</span>
        </div>
      </section>

      {/* NEXT PAGE */}
      <section className="next-page-section">
        <span className="section-kicker">THE JOURNEY CONTINUES</span>
        <h2>THERE IS MORE TO <span className="gradient-text">DISCOVER.</span></h2>
        <p>Continue exploring the Dark Empire world.</p>

        <Link href="/about" className="next-button">
          NEXT PAGE <ArrowRight size={19} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link href="/" className="footer-brand">DARK EMPIRE<span>.</span></Link>

        <p>Designed with creativity. Built with purpose.</p>

        <div className="footer-line" />

        <small>© {new Date().getFullYear()} Dark Empire. All rights reserved.</small>
      </footer>
    </main>
  );
}
