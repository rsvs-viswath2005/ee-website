// CompanySection.js
import React from 'react';

import './AboutUs.css';

function CompanySection() {
  return (
    <div className="full-width-container">
      <div className="company-section-image-container">
        <img
          src="/aboutus1.png"
          alt="Buildings Reimagined"
          className="company-section-hero-image" 
        />
      </div>
      <div className="company-content">
        
        {/* Buildings Reimagined */}
        <div className="content-section centered fade-in-section">
          <div className="section-content text-center company-centered-content">
            <div className="section-header centered">
              <h3 className="section-title company-section-title">Buildings Reimagined: From Passive Consumers to Active Contributors.</h3>
            </div>
            <div className="section-text company-section-text">
              <p>A visual shift from high-emission, energy-hungry buildings to intelligent, climate-responsive infrastructure. Powered by Elements Energy, buildings become active participants in the clean energy future — monitoring, optimizing, and decarbonizing every day.</p>
            </div>
          </div>
        </div>

        {/* The Elements Story */}
        <div className="lightblue-overlay">
          <div className="content-section fade-in-section">
            <div className="section-layout">
              <div className="section-content">
                <div className="section-header">
                  <h3 className="section-title">The Elements Story</h3>
                  <p className='para1'>Where design meets data. Where sustainability gets real.</p>
                </div>
                <div className="section-text">
                  <p>
                    It all started with a simple question: Why are buildings — the very spaces meant to shelter and serve us, contributing so heavily to the climate crisis?
                 
                    Elements Energy was founded on June 21st, 2024, by two people united by more than a surname. They shared a powerful vision to transform how the world builds and operates spaces in the age of climate crisis.             
                  </p>
                  <p>One came from the world of architecture and urban design, deeply aware of how buildings shape people and the planet. The other came from the fields of renewable energy and technology, immersed in systems, sensors, and the data behind clean power. Both had seen, from different angles, how deeply broken our approach to sustainability was, especially in the built environment. So, they joined forces.
                  Not just to raise awareness, but to build solutions.</p>
                </div>
              </div>
              <div className="section-image-container slide-in-right">
                <img
                  src="/aboutus2.png"
                  alt="Sustainable energy infrastructure"
                  className="section-image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Born from Experience */}
        <div className="content-section fade-in-section">
          <div className="section-layout">
            <div className="section-image-container slide-in-left">
              <img
                src="/aboutus3.png"
                alt="Clean renewable energy future"
                className="section-image"
              />
            </div>
            <div className="section-content">
              <div className="section-header">
                <h3 className="section-title">Born from Experience. Built at IIT Madras</h3>
              </div>
              <div className="section-text">
                <p>
                  Their shared passion became a venture — one rooted in both vision and engineering. Incubated at IIT Madras and built inside the Research Park, Elements Energy evolved from idea to impact in one of India's most cutting-edge innovation ecosystems.
                </p>
                <p>
                  There, alongside researchers and energy pioneers, they developed and tested their core technology — not in theory, but in live buildings. The result was a robust, real-time Sustainability Operating System — a platform capable of measuring, managing, and optimizing everything from energy and water to indoor air quality and carbon emissions.
                </p>
                <p>
                  As a result, future generations will enjoy a brighter, more sustainable world, free from the burdens of pollution and climate change.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why We Started This */}
        <div className="lightblue-overlay">
          <div className="content-section fade-in-section dark-section">
            <div className="section-layout">
              <div className="section-content">
                <div className="section-header">
                  <h3 className="section-title">Why We Started This?</h3>
                </div>
                <div className="section-text">
                  <p>
                    Because buildings today are silently responsible for over 40% of global emissions — and most operate without any visibility into their environmental impact. They're designed with good intent, but maintained with blind systems.
                  </p>
                  <p>
                    We started Elements Energy to change that. We believe every building can be intelligent, efficient, and climate-aligned — if given the right tools.
                  </p>
                  <p>
                    And we believe those tools must be simple, scalable, and grounded in real-world performance.
                  </p>
                </div>
              </div>
              <div className="section-image-container slide-in-right">
                <img
                  src=""
                  alt="Our mission"
                  className="section-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanySection;
