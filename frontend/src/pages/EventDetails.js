import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/events/${id}`)
      .then(({ data }) => setEvent(data))
      .catch(() => toast.error('Event not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async () => {
    if (!isAuthenticated()) {
      toast.info('Please login to book tickets');
      navigate('/login');
      return;
    }
    setBooking(true);
    try {
      const { data } = await API.post('/bookings', { eventId: parseInt(id), ticketsBooked: tickets });
      toast.success(`Booking confirmed! Reference: ${data.bookingReference}`);
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (!event) return <div className="container py-5 text-center">Event not found.</div>;

  return (
    <div className="container py-4">
      <Link to="/events" className="btn btn-link text-decoration-none mb-3">
        <i className="bi bi-arrow-left me-1"></i>Back to Events
      </Link>
      <div className="card shadow border-0">
        <div className="card-body p-4 p-md-5">
          <div className="row">
            <div className="col-md-8">
              <span className="badge bg-primary mb-2">{event.category}</span>
              <h2 className="fw-bold">{event.eventName}</h2>
              <p className="text-muted fs-5">
                <i className="bi bi-geo-alt me-2"></i>{event.location}
              </p>
              <p className="text-muted">
                <i className="bi bi-calendar me-2"></i>
                {new Date(event.eventDate).toLocaleString()}
              </p>
              <hr />
              <div className="row g-3">
                <div className="col-sm-4">
                  <div className="p-3 bg-light rounded text-center">
                    <div className="text-muted small">Total Seats</div>
                    <div className="fw-bold fs-4">{event.totalSeats}</div>
                  </div>
                </div>
                <div className="col-sm-4">
                  <div className="p-3 bg-light rounded text-center">
                    <div className="text-muted small">Available</div>
                    <div className={`fw-bold fs-4 ${event.availableSeats > 0 ? 'text-success' : 'text-danger'}`}>
                      {event.availableSeats}
                    </div>
                  </div>
                </div>
                <div className="col-sm-4">
                  <div className="p-3 bg-light rounded text-center">
                    <div className="text-muted small">Price</div>
                    <div className="fw-bold fs-4 text-primary">₹{event.ticketPrice}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mt-4 mt-md-0">
              <div className="card bg-light border-0">
                <div className="card-body">
                  <h5 className="fw-bold mb-3">Book Tickets</h5>
                  {event.availableSeats > 0 ? (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Number of Tickets</label>
                        <input type="number" className="form-control" min="1"
                          max={event.availableSeats} value={tickets}
                          onChange={(e) => setTickets(parseInt(e.target.value) || 1)} />
                      </div>
                      <div className="mb-3 p-2 bg-white rounded">
                        <strong>Total: ₹{(event.ticketPrice * tickets).toFixed(2)}</strong>
                      </div>
                      <button className="btn btn-primary w-100 py-2" onClick={handleBook} disabled={booking}>
                        {booking ? 'Booking...' : 'Book Now'}
                      </button>
                    </>
                  ) : (
                    <div className="alert alert-danger mb-0">This event is sold out.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
