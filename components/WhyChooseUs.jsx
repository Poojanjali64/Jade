"use client";

import { Activity, Network, User } from "lucide-react";
import "./whychooseus.css";

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-choose-us">
      <div className="why-header">
        <span className="why-tag">Why Choose Us</span>
        <h2>Wellness care tailored to your needs</h2>
        <p>
          We bridge the gap in healthcare by focusing on preventive, affordable,
          and holistic wellness solutions.
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <User size={30} />
          <h3>Personalized Approach</h3>
          <p>Focused on you, not just diseases.</p>
        </div>

        <div className="feature-card">
          <Network size={30} />
          <h3>Address The Root Cause</h3>
          <p>We deeply analyze history to treat the root cause.</p>
        </div>

        <div className="feature-card">
          <Activity size={30} />
          <h3>Improve Chronic Illness</h3>
          <p>Reversing chronic illness trends with care.</p>
        </div>
      </div>

      <div className="why-stats">
        <div>
          <strong>30+</strong>
          <span>Years Experience</span>
        </div>
        <div>
          <strong>5K+</strong>
          <span>Happy Patients</span>
        </div>
        <div>
          <strong>10K+</strong>
          <span>Treatments</span>
        </div>
      </div>
    </section>
  );
}
