import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <section className="hero-section text-white text-center py-5">
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3">Discover Amazing Events</h1>
          <p className="lead mb-4 opacity-75">
            Book tickets for concerts, conferences, sports, and more — all in one place.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/events" className="btn btn-light btn-lg px-4">
              <i className="bi bi-calendar-event me-2"></i>Browse Events
            </Link>
            <Link to="/register" className="btn btn-outline-light btn-lg px-4">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm feature-card">
              <div className="card-body p-4">
                <div className="feature-icon mb-3"><i className="bi bi-lightning-charge-fill"></i></div>
                <h5 className="card-title">Instant Booking</h5>
                <p className="card-text text-muted">Book tickets in seconds with real-time seat availability.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm feature-card">
              <div className="card-body p-4">
                <div className="feature-icon mb-3"><i className="bi bi-shield-check"></i></div>
                <h5 className="card-title">Secure Payments</h5>
                <p className="card-text text-muted">Your bookings are protected with industry-standard security.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm feature-card">
              <div className="card-body p-4">
                <div className="feature-icon mb-3"><i className="bi bi-x-circle-fill"></i></div>
                <h5 className="card-title">Easy Cancellation</h5>
                <p className="card-text text-muted">Cancel bookings anytime and get your seats restored instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
