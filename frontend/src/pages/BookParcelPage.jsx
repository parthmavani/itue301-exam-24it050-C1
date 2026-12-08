import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  // Derived during render, not stored in state
  const numericWeight = parseFloat(weightKg) || 0;
  const baseCharge = 50 + 20 * numericWeight;
  const estimatedCharge =
    numericWeight > 0 ? Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge) : 0;

  useEffect(() => {
    fetch(`${API_URL}/hubs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.hubs && data.hubs.length > 0) {
          setHubs(data.hubs);
          const firstOperational = data.hubs.find((h) => h.isOperational);
          setOriginHubId(firstOperational ? firstOperational._id : data.hubs[0]._id);
        }
      })
      .catch(() => setError('Failed to load hubs'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Booking failed');
      }

      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('1');
      setServiceType('standard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Book a Parcel</h2>
      {error && <p className="error-msg">{error}</p>}
      {bookedTrackingId && (
        <div className="success-msg">
          Parcel booked successfully! Tracking ID: <strong>{bookedTrackingId}</strong>
        </div>
      )}
      <form onSubmit={handleSubmit} className="form-card">
        <label>
          Origin Hub
          <select value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
            {hubs.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} ({hub.city}) {!hub.isOperational ? '[Offline]' : ''}
              </option>
            ))}
          </select>
        </label>

        <label>
          Destination City
          <input
            type="text"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            placeholder="e.g. Vadodara"
            required
          />
        </label>

        <label>
          Weight (kg)
          <input
            type="number"
            step="0.1"
            min="0.1"
            max="30"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
        </label>

        <label>
          Service Type
          <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
            <option value="standard">Standard</option>
            <option value="express">Express (1.5x)</option>
          </select>
        </label>

        <p className="estimate-box">
          Estimated charge: <strong>₹{estimatedCharge}</strong>
        </p>

        <button type="submit" disabled={submitting}>
          {submitting ? 'Booking...' : 'Book Parcel'}
        </button>
      </form>
    </div>
  );
}
