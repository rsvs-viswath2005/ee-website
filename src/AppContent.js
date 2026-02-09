import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container, Button, Row, Col } from 'react-bootstrap';
import Footer from './Footer';

import Partners from './Partner';
import Solutions from './Solution';
import About from './About';
import WhatDrivesUs from './WhatDriveUs';
import ImpactStats from './ImpactStats';
import Spotlight from './Spotlight';
import Operate from './Operate';
import Design from './Design';
import Contact from './Contact';
import Build from './Build';
import ProjectsContent from './Projects';
import Project2 from './Project2';
import Project3 from './Project3';
import Project4 from './Project4';
import Project5 from './Project5';
import Login from './Login';
import CompanySection from './CompanySection';
import TeamSection from './TeamSection';
import CareerSection from './CareerSection';

function Typewriter({ texts, speed = 100, pause = 2000 }) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    let timeout;
    const currentText = texts[textIndex];

    if (!deleting && charIndex < currentText.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), speed);
    } else if (!deleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((textIndex + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, pause, speed, textIndex, texts]);

  const currentFullText = texts[textIndex];
  const visibleText = currentFullText.substring(0, charIndex);
  const paddedText = visibleText.padEnd(currentFullText.length, ' ');

  return (
    <div
      className="texttype"
      style={{
        display: 'flex',
        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
        lineHeight: 1.3,
        textAlign: 'left',
        fontWeight: '600',
        fontFamily: 'Poppins, sans-serif',
        color: '#fff',
        gap: '1rem',
        minWidth: '12ch',
      }}
    >
      <span style={{ whiteSpace: 'nowrap' }} className="empoweringtext">
        Empowering
      </span>
      <span
        className="Typingtext"
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 'clamp(2rem, 3vw, 1.5rem)',
          minWidth: '12ch',
          fontWeight: '600',
          display: 'inline-block',
          lineHeight: 1.55,
          textAlign: 'left',
        }}
      >
        {paddedText
          .split('')
          .map((char, idx) => (idx === charIndex ? (blink ? '|' : ' ') : char))
          .join('')}
      </span>
    </div>
  );
}

function AppContent({
  activePage,
  scrolled,
  showAssessmentForm,
  showAboutMega,
  showMega,
  setActivePage,
  setShowAssessmentForm,
  setShowAboutMega,
  setShowMega,
}) {
  return (
    <>
      <div className="cursor-dot" />
      <div className="cursor-ring" />
      <Navbar
        expand="lg"
        collapseOnSelect
        fixed="top"
        className={`py-3 ${scrolled ? 'scrolled' : ''}`}
      >
        <Container>
          <Navbar.Brand
            href="#home"
            onClick={() => setActivePage('home')}
            className="brand-logo"
          >
            <img
              src={scrolled ? './logo-light.png' : './logo-dark.png'}
              alt=""
              className={scrolled ? 'logo-dark' : 'logo-light'}
              onError={(e) => {
                console.error('Failed to load logo:', e.target.src);
                e.target.style.display = 'none';
              }}
            />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="#home" className="nav-link-custom">
                Home
              </Nav.Link>
              <div className="nav-item dropdown megamenu position-relative">
                <span
                  className="nav-link-custom dropdown-toggle"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowAboutMega((prev) => {
                      if (!prev) setShowMega(false);
                      return !prev;
                    });
                  }}
                  style={{ cursor: 'pointer', fontSize: '1rem', fontWeight: '300' }}
                >
                  About Us
                </span>
                {showAboutMega && (
                  <div
                    className="megamenu-content position-absolute p-3 bg-white shadow rounded"
                    style={{
                      top: '140%',
                      left: -200,
                      zIndex: 1000,
                      width: '600px',
                      padding: '2rem 2rem',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      alignItems: 'center',
                      gap: '3rem',
                      fontSize: '0.95rem',
                    }}
                  >
                    <div className="text-start">
                      <a
                        href="#CompanySection"
                        className="d-block fw-semibold text-dark text-decoration-none mb-1 text-center"
                        onClick={() => setShowAboutMega(false)}
                      >
                        Company
                      </a>
                      <p
                        className="text-muted mb-0 text-center"
                        style={{ fontSize: '12px' }}
                      >
                        Smart building layouts and passive energy strategies.
                      </p>
                    </div>

                    <div className="text-start">
                      <a
                        href="#CareerSection"
                        className="d-block fw-semibold text-dark text-decoration-none mb-1 text-center"
                        onClick={() => setShowAboutMega(false)}
                      >
                        Career
                      </a>
                      <p
                        className="text-muted mb-0 text-center"
                        style={{ fontSize: '12px' }}
                      >
                        Manage and monitor usage with intelligent analytics.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="nav-item dropdown megamenu position-relative">
                <span
                  className="nav-link-custom dropdown-toggle"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowMega((prev) => {
                      if (!prev) setShowAboutMega(false);
                      return !prev;
                    });
                  }}
                  style={{ cursor: 'pointer', fontSize: '1rem', fontWeight: '300' }}
                >
                  Solutions
                </span>
                {showMega && (
                  <div
                    className="megamenu-content position-absolute p-3 bg-white shadow rounded"
                    style={{
                      top: '140%',
                      left: -200,
                      zIndex: 1000,
                      width: '600px',
                      padding: '2rem 2rem',
                      fontFamily: 'Inter, sans-serif',
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      alignItems: 'center',
                      gap: '3rem',
                      fontSize: '0.95rem',
                    }}
                  >
                    <div className="text-start">
                      <a
                        href="#Design"
                        className="d-block fw-semibold text-dark text-decoration-none mb-1"
                        onClick={() => setShowMega(false)}
                      >
                        Design
                      </a>
                      <p className="text-muted mb-0" style={{ fontSize: '12px' }}>
                        Smart building layouts and passive energy strategies.
                      </p>
                    </div>
                    <div className="text-start">
                      <a
                        href="#Build"
                        className="d-block fw-semibold text-dark text-decoration-none mb-1"
                        onClick={() => setShowMega(false)}
                      >
                        Build
                      </a>
                      <p className="text-muted mb-0" style={{ fontSize: '12px' }}>
                        Efficient construction with integrated energy systems.
                      </p>
                    </div>
                    <div className="text-start">
                      <a
                        href="#operate"
                        className="d-block fw-semibold text-dark text-decoration-none mb-1"
                        onClick={() => setShowMega(false)}
                      >
                        Operate
                      </a>
                      <p className="text-muted mb-0" style={{ fontSize: '12px' }}>
                        Manage and monitor usage with intelligent analytics.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <Nav.Link href="#Projects" className="nav-link-custom">
                Projects
              </Nav.Link>
              <Nav.Link href="#Contact" className="nav-link-custom">
                Contact
              </Nav.Link>
              <Button href="#Login" variant="success" className="ms-2 px-2 py-1 small-btn">
                Login
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {activePage === 'home' && (
        <>
          <section className="hero-section">
            {/* Hero background would go here */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="hero-video"
            >
              <source src="hero.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <Container className="hero-content">
              <Row className="align-items-center justify-content-center">
                <Col lg={10} className="hero-copy text-center">
                  <h1>Sustainable Energy Solutions</h1>
                  <div className="hero-type">
                    <Typewriter
                      texts={['Industries', 'Hotels', 'Residencies', 'Utilities']}
                      speed={70}
                      pause={1000}
                    />
                  </div>
                  <h2>For a Greener Tomorrow</h2>
                  <div className="hero-actions">
                    <Button variant="success" onClick={() => setShowAssessmentForm(true)}>
                      Book a Free Energy Assessment
                    </Button>
                  </div>
                </Col>
                <Col lg={5} className="hero-panel" />
              </Row>
            </Container>

            {showAssessmentForm && (
              <div
                className="form-overlay"
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0,0,0,0.7)',
                  zIndex: 1000,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div
                  className="form-popup"
                  style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    width: '90%',
                    maxWidth: '500px',
                    position: 'relative',
                  }}
                >
                  <button
                    className="close-button"
                    onClick={() => setShowAssessmentForm(false)}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                    }}
                  >
                    Ã—
                  </button>

                  <form
                    action="https://formsubmit.co/support@elementsenergies.com"
                    method="POST"
                    className="cta-form"
                    encType="multipart/form-data"
                  >
                    <input
                      type="hidden"
                      name="_subject"
                      value="New Energy Assessment Request"
                    />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_template" value="table" />

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        required
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          border: '1px solid #ccc',
                        }}
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Your contact number"
                        required
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          border: '1px solid #ccc',
                        }}
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your email address"
                        required
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          border: '1px solid #ccc',
                        }}
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject of message"
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          border: '1px solid #ccc',
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="submit-button"
                      style={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '4px',
                        fontWeight: '600',
                        width: '100%',
                        cursor: 'pointer',
                      }}
                    >
                      Submit Application
                    </button>
                  </form>
                </div>
              </div>
            )}
          </section>

          <section className="section about-section">
            <About />
          </section>
          <section className="section drives-section">
            <WhatDrivesUs />
          </section>
          <section className="section solutions-section">
            <Solutions />
          </section>
          <section className="section impact-section">
            <ImpactStats />
          </section>
          <section className="section spotlight-section">
            <Spotlight />
          </section>
          <section className="section partners-section">
            <Partners />
          </section>
        </>
      )}

      {activePage === 'Contact' && <Contact />}
      {activePage === 'operate' && <Operate />}
      {activePage === 'Design' && <Design />}
      {activePage === 'Build' && <Build />}
      {activePage === 'Projects' && <ProjectsContent setActivePage={setActivePage} />}
      {activePage === 'Project2' && <Project2 setActivePage={setActivePage} />}
      {activePage === 'Project3' && <Project3 setActivePage={setActivePage} />}
      {activePage === 'Project4' && <Project4 setActivePage={setActivePage} />}
      {activePage === 'Project5' && <Project5 setActivePage={setActivePage} />}
      {activePage === 'Login' && <Login />}
      {activePage === 'CompanySection' && <CompanySection />}
      {activePage === 'TeamSection' && <TeamSection />}
      {activePage === 'CareerSection' && <CareerSection />}

      <Footer setActivePage={setActivePage} />
    </>
  );
}

export default AppContent;
