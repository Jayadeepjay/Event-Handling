import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function BookingStatusPage() {
  const router = useRouter();
  const { bookingId } = router.query;
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookingId) return;
    let interval;
    async function fetchStatus() {
      setLoading(true);
      const res = await fetch(`/api/bookings?customerId=CUST-001`);
      const bookings = await res.json();
      const booking = bookings.find(b => b.id === bookingId);
      if (booking) {
        setStatus(booking.status);
      } else {
        setStatus('not found');
      }
      setLoading(false);
    }
    fetchStatus();
    interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, [bookingId]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">Booking Status</h1>
        {loading ? (
          <div className="text-gray-500">Checking status...</div>
        ) : status === 'confirmed' ? (
          <div className="text-green-600 text-xl font-semibold mb-4">Accepted by Vendor</div>
        ) : status === 'cancelled' ? (
          <div className="text-red-600 text-xl font-semibold mb-4">Rejected by Vendor</div>
        ) : status === 'pending' ? (
          <div className="text-yellow-600 text-xl font-semibold mb-4">Waiting for Vendor Response...</div>
        ) : (
          <div className="text-gray-500">Booking not found.</div>
        )}
        <button
          className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-lg"
          onClick={() => router.push('/cust-booking')}
        >
          Back to Bookings
        </button>
      </div>
    </div>
  );
} 