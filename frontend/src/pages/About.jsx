import React from 'react';
import { Car, Users, Shield, Globe, Award, Heart, Clock, TrendingUp, MapPin, CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <Shield size={40} />,
      title: "Trust & Safety",
      description: "Your safety is our priority. All our vehicles are regularly maintained and fully insured.",
      colorClass: "value-card-blue"
    },
    {
      icon: <Heart size={40} />,
      title: "Customer First",
      description: "We put our customers at the heart of everything we do, ensuring exceptional service.",
      colorClass: "value-card-red"
    },
    {
      icon: <Globe size={40} />,
      title: "Local Expertise",
      description: "Deep knowledge of Sri Lankan roads and destinations to guide your journey.",
      colorClass: "value-card-green"
    },
    {
      icon: <Award size={40} />,
      title: "Quality Service",
      description: "Award-winning service recognized across the industry for excellence.",
      colorClass: "value-card-yellow"
    }
  ];

  const milestones = [
    { year: "2001", event: "Founded in Sri Lanka", icon: "🚀" },
    { year: "2005", event: "Expanded to all 9 provinces", icon: "📍" },
    { year: "2010", event: "1 Million bookings milestone", icon: "🎉" },
    { year: "2015", event: "Launched mobile app", icon: "📱" },
    { year: "2020", event: "3 Million satisfied customers", icon: "⭐" },
    { year: "2025", event: "Leading car rental in Sri Lanka", icon: "🏆" }
  ];

  const stats = [
    { number: "4.8", label: "Average Rating", icon: <Award /> },
    { number: "4M+", label: "Bookings", icon: <TrendingUp /> },
    { number: "24/7", label: "Support", icon: <Clock /> },
    { number: "9", label: "Provinces", icon: <MapPin /> }
  ];

  const team = [
    {
      name: "Rajitha Fernando",
      position: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      description: "Visionary leader with 25+ years in the travel industry"
    },
    {
      name: "Sanduni Perera",
      position: "Operations Director",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      description: "Ensuring seamless operations across all locations"
    },
    {
      name: "Kamal Silva",
      position: "Customer Experience Manager",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
      description: "Dedicated to making every journey memorable"
    },
    {
      name: "Nishani Jayawardena",
      position: "Fleet Manager",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      description: "Maintaining our world-class vehicle fleet"
    }
  ];

  const features = [
    { icon: <CheckCircle size={32} />, title: "Best Price Guarantee", text: "We match any lower price you find" },
    { icon: <CheckCircle size={32} />, title: "Free Cancellation", text: "Cancel up to 24 hours before pickup" },
    { icon: <CheckCircle size={32} />, title: "No Hidden Fees", text: "Transparent pricing, no surprises" },
    { icon: <CheckCircle size={32} />, title: "24/7 Support", text: "Always here when you need us" },
    { icon: <CheckCircle size={32} />, title: "New Fleet", text: "Well-maintained, modern vehicles" },
    { icon: <CheckCircle size={32} />, title: "Island-wide Coverage", text: "Service across all 9 provinces" }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-bg"></div>
        <div className="about-hero-content">
          <div className="about-hero-text">
            <h1 className="about-hero-title">
              Your Trusted Partner for Car Rentals in Sri Lanka
            </h1>
            <p className="about-hero-subtitle">
              Since 2001, we've been helping travelers explore the beauty of Sri Lanka with reliable, affordable car rentals.
            </p>
            <div className="about-hero-buttons">
              <button className="about-btn-primary">
                Start Your Journey
              </button>
              <button className="about-btn-secondary">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="about-stats-section">
        <div className="about-container">
          <div className="about-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="about-stat-card">
                <div className="about-stat-icon">
                  {stat.icon}
                </div>
                <div className="about-stat-number">{stat.number}</div>
                <div className="about-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="about-story-section">
        <div className="about-container">
          <div className="about-story-grid">
            <div className="about-story-content">
              <h2 className="about-section-title">Our Story</h2>
              <p className="about-story-text">
                VroomVroomVroom was born from a simple vision: to make car rentals in Sri Lanka easy, affordable, and reliable. What started as a small operation in Colombo has grown into the country's most trusted car rental service.
              </p>
              <p className="about-story-text">
                Over the past two decades, we've helped millions of travelers discover the wonders of Sri Lanka. From the ancient cities of the Cultural Triangle to the pristine beaches of the south coast, from the misty tea plantations of the hill country to the wildlife sanctuaries of the dry zone.
              </p>
              <p className="about-story-text">
                Today, we operate across all nine provinces, offering a fleet of over 1,000 vehicles and serving customers 24/7 with dedication and passion.
              </p>
            </div>
            <div className="about-story-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1552799446-159ba9523315?w=800&q=80" 
                alt="Car rental service" 
                className="about-story-image"
              />
              <div className="about-story-badge">
                <div className="about-badge-number">24+</div>
                <div className="about-badge-text">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="about-values-section">
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title">Our Core Values</h2>
            <p className="about-section-subtitle">
              The principles that guide everything we do and drive us to excellence
            </p>
          </div>
          <div className="about-values-grid">
            {values.map((value, index) => (
              <div key={index} className={`about-value-card ${value.colorClass}`}>
                <div className="about-value-icon">{value.icon}</div>
                <h3 className="about-value-title">{value.title}</h3>
                <p className="about-value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="about-timeline-section">
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title">Our Journey</h2>
            <p className="about-section-subtitle">Milestones that shaped our story</p>
          </div>
          <div className="about-timeline-grid">
            {milestones.map((milestone, index) => (
              <div key={index} className="about-milestone-card">
                <div className="about-milestone-icon">{milestone.icon}</div>
                <div className="about-milestone-year">{milestone.year}</div>
                <p className="about-milestone-event">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="about-team-section">
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title">Meet Our Team</h2>
            <p className="about-section-subtitle">
              The passionate people behind VroomVroomVroom who make your journey special
            </p>
          </div>
          <div className="about-team-grid">
            {team.map((member, index) => (
              <div key={index} className="about-team-card">
                <div className="about-team-image-wrapper">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="about-team-image"
                  />
                  <div className="about-team-overlay"></div>
                </div>
                <div className="about-team-info">
                  <h3 className="about-team-name">{member.name}</h3>
                  <p className="about-team-position">{member.position}</p>
                  <p className="about-team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="about-features-section">
        <div className="about-container">
          <div className="about-section-header about-features-header">
            <h2 className="about-section-title">Why Choose VroomVroomVroom?</h2>
            <p className="about-section-subtitle">
              Experience the difference with Sri Lanka's most trusted car rental service
            </p>
          </div>
          <div className="about-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="about-feature-card">
                <div className="about-feature-icon">{feature.icon}</div>
                <h3 className="about-feature-title">{feature.title}</h3>
                <p className="about-feature-text">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="about-cta-section">
        <div className="about-cta-content">
          <h2 className="about-cta-title">Ready to Start Your Adventure?</h2>
          <p className="about-cta-text">
            Join millions of satisfied customers who have explored Sri Lanka with VroomVroomVroom
          </p>
          <div className="about-cta-buttons">
            <button className="about-cta-btn-primary">
              Book Your Car Now
            </button>
            <button className="about-cta-btn-secondary">
              View Our Fleet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;