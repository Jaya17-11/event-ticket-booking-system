import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/events')
      .then(({ data }) => setEvents(data))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = events.filter(e =>
    e.eventName.toLowerCase().includes(search.toLowerCase()) ||
    e.category.toLowerCase().includes(search.toLowerCase()) ||
    e.location.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="fw-bold mb-0">Upcoming Events</h2>
        <input type="search" className="form-control w-auto" placeholder="Search events..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-calendar-x display-1"></i>
          <p className="mt-3">No events found.</p>
        </div>
      ) : (
        <div className="row g-4">
          {filtered.map(event => (
            <div key={event.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 event-card">
                <div className="card-body">
                  <span className="badge bg-primary mb-2">{event.category}</span>
                  <h5 className="card-title fw-bold">{event.eventName}</h5>
                  <p className="text-muted mb-1">
                    <i className="bi bi-geo-alt me-1"></i>{event.location}
                  </p>
                  <p className="text-muted mb-2">
                    <i className="bi bi-calendar me-1"></i>
                    {new Date(event.eventDate).toLocaleString()}
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="fw-bold text-primary fs-5">₹{event.ticketPrice}</span>
                    <span className={`badge ${event.availableSeats > 0 ? 'bg-success' : 'bg-danger'}`}>
                      {event.availableSeats > 0 ? `${event.availableSeats} seats left` : 'Sold Out'}
                    </span>
                  </div>
                </div>
                <div className="card-footer bg-transparent border-0 pb-3">
                  <Link to={`/events/${event.id}`} className="btn btn-outline-primary w-100">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventList;
