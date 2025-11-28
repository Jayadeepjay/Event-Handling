import React, { useState, useEffect } from 'react';
import { CalendarIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/router';

const customerNavItems = [
  {
    name: 'Dashboard',
    href: '/cust-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">🏠</span>,
    current: false,
  },
  {
    name: 'Events',
    href: '/event-customizer',
    icon: () => <span className="w-5 h-5 mr-3">🎉</span>,
    current: false,
  },
  {
    name: 'Booking',
    href: '/cust-booking',
    icon: () => <span className="w-5 h-5 mr-3">📅</span>,
    current: true,
  },
  {
    name: 'Profile',
    href: '/cust-profile',
    icon: () => <span className="w-5 h-5 mr-3">👤</span>,
    current: false,
  },
];

export default function CustomerBookingPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    date: '',
    time: '',
    guests: 50,
    addOns: [],
  });
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userBookings, setUserBookings] = useState([]);
  const [bookingId, setBookingId] = useState(null);
  const CUSTOMER_ID = 'CUST-001'; // Simulated customer id
  const [latestBookingStatus, setLatestBookingStatus] = useState(null);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    async function fetchApprovedGigs() {
      setLoading(true);
      const res = await fetch('/api/gigs');
      const gigs = await res.json();
      setServices(gigs.filter(gig => gig.status === 'approved'));
      setLoading(false);
    }
    fetchApprovedGigs();
    // Fetch user bookings
    async function fetchBookings() {
      const res = await fetch(`/api/bookings?customerId=${CUSTOMER_ID}`);
      const bookings = await res.json();
      setUserBookings(bookings);
    }
    fetchBookings();
  }, []);

  // Poll for booking status updates after booking is confirmed
  useEffect(() => {
    if (step === 3) {
      const interval = setInterval(async () => {
        const res = await fetch(`/api/bookings?customerId=${CUSTOMER_ID}`);
        const bookings = await res.json();
        setUserBookings(bookings);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleBookingSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const bookingPayload = {
        gigId: selectedService.id,
        companyName: selectedService.companyName,
        category: selectedService.category,
        date: bookingDetails.date,
        time: bookingDetails.time,
        guests: Number(bookingDetails.guests),
        createdAt: new Date().toISOString(),
        customerId: CUSTOMER_ID,
        vendorId: selectedService.vendorId || 'VD-001',
      };
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload),
      });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText);
      }
      let booking;
      booking = await res.json();
      setBookingId(booking.id);
      setStep(3); // Confirmation step
      // Refresh bookings list
      const bookingsRes = await fetch(`/api/bookings?customerId=${CUSTOMER_ID}`);
      setUserBookings(await bookingsRes.json());
      // Do NOT redirect to cust-status page
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const checkBookingStatus = async () => {
    if (!bookingId) return;
    const res = await fetch(`/api/bookings?customerId=${CUSTOMER_ID}`);
    const bookings = await res.json();
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      setLatestBookingStatus(booking.status);
    } else {
      setLatestBookingStatus('not found');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold mr-3">
                  JD
                </div>
                <div>
                  <h3 className="font-medium">John Doe</h3>
                  <p className="text-sm text-gray-500">Premium Member</p>
                </div>
              </div>
              <nav>
                <ul className="space-y-2">
                  {customerNavItems.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                          item.current
                            ? 'bg-purple-50 text-purple-600'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h1 className="text-3xl font-bold mb-8">Book Your Event</h1>
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold">Select a Service</h2>
                  {loading ? (
                    <div>Loading available gigs...</div>
                  ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {services.length === 0 ? (
                      <div className="col-span-3 text-center text-gray-500">No approved gigs available for booking.</div>
                    ) : (
                      services.map((service) => (
                      <div 
                        key={service.id} 
                        onClick={() => setSelectedService(service)}
                        className={`p-4 border rounded-lg cursor-pointer ${
                          selectedService?.id === service.id 
                            ? 'border-purple-500 bg-purple-50' 
                            : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <h3 className="font-medium">{service.companyName}</h3>
                          <p className="text-gray-600 capitalize">{service.category}</p>
                          <p className="text-gray-600">{service.description}</p>
                          <p className="text-gray-600">Basic: ${service.pricingBasic}</p>
                      </div>
                      ))
                    )}
                  </div>
                  )}
                  <button 
                    onClick={() => setStep(2)} 
                    disabled={!selectedService}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg disabled:bg-gray-400"
                  >
                    Next: Select Date & Time
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold">When is your event?</h2>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <label className="block mb-2 font-medium">Date</label>
                      <input 
                        type="date" 
                        value={bookingDetails.date}
                        onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
                        className="w-full p-2 border rounded-lg"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block mb-2 font-medium">Time</label>
                      <select 
                        value={bookingDetails.time}
                        onChange={(e) => setBookingDetails({...bookingDetails, time: e.target.value})}
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="">Select Time</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="6:00 PM">6:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 font-medium">Number of Guests</label>
                    <input 
                      type="number" 
                      min="1"
                      value={bookingDetails.guests}
                      onChange={(e) => setBookingDetails({...bookingDetails, guests: e.target.value})}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <button 
                    onClick={handleBookingSubmit}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Confirm Booking'}
                  </button>
                  {submitError && <div className="text-red-600 mt-2">{submitError}</div>}
                </div>
              )}

              {step === 3 && (
                <div className="text-center py-8">
                  <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                  <p className="text-gray-600 mb-6">
                    Your {selectedService?.companyName} booking for {bookingDetails.date} is confirmed.<br/>
                    Booking ID: {bookingId}
                  </p>
                  
                  {latestBookingStatus && (
                    <div className="mt-2 text-lg font-semibold">
                      Status: {latestBookingStatus === 'confirmed' ? (
                        <span className="text-green-600">Accepted</span>
                      ) : latestBookingStatus === 'cancelled' ? (
                        <span className="text-red-600">Rejected</span>
                      ) : (
                        <span className="text-yellow-600">Pending</span>
                      )}
                    </div>
                  )}
                  
                </div>
              )}
            </div>
            {/* List of user's bookings */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
              <h2 className="text-xl font-bold mb-4">My Bookings</h2>
              {userBookings.length === 0 ? (
                <div className="text-gray-500">No bookings yet.</div>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {userBookings.map(b => (
                    <li key={b.id} className="py-3 flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <span className="font-medium">{b.companyName}</span> <span className="text-gray-500">({b.category})</span><br/>
                        <span className="text-gray-600">{b.date} at {b.time} for {b.guests} guests</span>
                        <br/>
                        <span className={`text-xs font-semibold ml-1 ${b.status === 'confirmed' ? 'text-green-600' : b.status === 'cancelled' ? 'text-red-600' : 'text-yellow-600'}`}>Vendor: {b.status === 'confirmed' ? 'Accepted' : b.status === 'cancelled' ? 'Rejected' : 'Pending'}</span>
                      </div>
                      <div className="text-gray-400 text-xs mt-2 md:mt-0">Booking ID: {b.id}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}