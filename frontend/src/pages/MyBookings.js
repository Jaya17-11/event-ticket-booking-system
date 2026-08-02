import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDialog from '../components/ConfirmDialog';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState(null);
  const { user } = useAuth();

  const fetchBookings = () => {
    API.get('/bookings/my')
      .then(({ data }) => setBookings(data))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async () => {
    try {
      await API.put(`/bookings/${cancelId}/cancel`);
      toast.success('Booking cancelled successfully');
      setCancelId(null);
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancellation failed');
    }
  };

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-ticket-perforated display-1 text-muted"></i>
          <p className="mt-3 text-muted">No bookings yet.</p>
          <Link to="/events" className="btn btn-primary">Browse Events</Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Reference</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td><code>{b.bookingReference}</code></td>
                  <td>{b.eventName}</td>
                  <td>{b.ticketsBooked}</td>
                  <td>₹{b.totalAmount}</td>
                  <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${b.status === 'BOOKED' ? 'bg-success' : 'bg-secondary'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status === 'BOOKED' && (
                      <button className="btn btn-sm btn-outline-danger" onClick={() => setCancelId(b.id)}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        show={!!cancelId}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? Seats will be restored."
        onConfirm={handleCancel}
        onCancel={() => setCancelId(null)}
        confirmText="Yes, Cancel"
      />
    </div>
  );
};

export default MyBookings;
