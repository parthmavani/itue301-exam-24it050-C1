const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <strong>{trackingId}</strong>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="badge-express">EXPRESS</span>}
          <span className="badge-status" style={{ backgroundColor: badgeColor }}>
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-card-body">
        <p>
          <strong>Destination:</strong> {destinationCity}
        </p>
        <p>
          <strong>Weight:</strong> {weightKg} kg
        </p>
        <p>
          <strong>Service:</strong> {serviceType}
        </p>
        <p>
          <strong>Charge:</strong> ₹{charge}
        </p>
      </div>

      {status === 'booked' && onCancel && (
        <div className="parcel-card-footer">
          <button className="btn-cancel" onClick={() => onCancel(trackingId)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
