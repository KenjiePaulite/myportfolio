"use client";

import Image from "next/image";
import "./style.css";

export default function Home() {
  return (
    <>
      <section id="home" className="hero-section">
        <div className="page-container">
          <header className="main-header">
            <nav className="main-nav">
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
          </header>

          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-subtitle-1">Hi, I’m</span>
              <span className="hero-name">Paulite Kenjie</span>
              <span className="hero-subtitle-2">Computer Science Student</span>
            </h1>
          </div>

          <div className="imgg">
            <Image src="/mypic.png" alt="My Picture" width={300} height={300} />
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="page-container">
          <h2 className="section-title about-title">ABOUT ME</h2>
          <p className="about-description">
            I'm Kenjie Paulite studying Computer Science Degree and pursuing to be become a web developer someday.<br />
            Technology is the future so I think I’m in a good path.
          </p>

          <div id="skills" className="skills-container">
            <h3 className="skills-title">Using now:</h3>

            <div className="skills-grid">
              <div className="skill-card html-card">
                <Image src="/html.svg" alt="HTML" width={60} height={60} className="skill-icon" />
                <span className="skill-name">HTML</span>
              </div>

              <div className="skill-card css-card">
                <Image src="/CSS.svg" alt="CSS" width={60} height={60} className="skill-icon" />
                <span className="skill-name">CSS</span>
              </div>

              <div className="skill-card figma-card">
                <Image src="/figma.svg" alt="Figma" width={60} height={60} className="skill-icon" />
                <span className="skill-name">Figma</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="page-container">
          <h2 className="section-title contact-main-title">My Contacts</h2>

          <div className="contact-cards-container">
            
            <div className="contact-card">
              <h3 className="contact-card-title">Contact Information</h3>
              <ul className="contact-list">

                <li className="contact-item">
                  <div className="contact-icon-wrapper">
                    <Image src="/envelope-solid-full.svg" alt="Email icon" width={30} height={30} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Email</span>
                    <span className="contact-value">Kpaulite@email.com</span>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="contact-icon-wrapper">
                    <Image src="/phone-solid-full.svg" alt="Phone icon" width={30} height={30} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Phone Number</span>
                    <span className="contact-value">+639926006402</span>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="contact-icon-wrapper">
                    <Image src="/location-dot-solid-full.svg" alt="Location icon" width={30} height={30} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Location</span>
                    <span className="contact-value">Ocine, Tigaon</span>
                  </div>
                </li>

              </ul>
            </div>

            <div className="contact-card">
              <h3 className="contact-card-title">My Social Media</h3>
              <ul className="contact-list">

                <li className="contact-item">
                  <Image src="/facebook.svg" alt="Facebook" width={30} height={30} className="social-icon" />
                  <div className="contact-details">
                    <span className="contact-label">Facebook</span>
                    <span className="contact-value">Kenjie Paulite</span>
                  </div>
                </li>

                <li className="contact-item">
                  <Image src="/x-twitter.svg" alt="Twitter" width={30} height={30} className="social-icon" />
                  <div className="contact-details">
                    <span className="contact-label">Twitter</span>
                    <span className="contact-value">Kenjie Paulite</span>
                  </div>
                </li>

                <li className="contact-item">
                  <Image src="/tiktok.svg" alt="Tiktok" width={30} height={30} className="social-icon" />
                  <div className="contact-details">
                    <span className="contact-label">Tiktok</span>
                    <span className="contact-value">@kenjiepaulite</span>
                  </div>
                </li>

              </ul>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
