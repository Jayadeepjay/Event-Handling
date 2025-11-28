import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckIcon, XMarkIcon, CalendarIcon } from '@heroicons/react/24/outline';

const vendorNavItems = [
  {
    name: 'Overview',
    href: '/vendor-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">📊</span>,
    current: false,
  },
  {
    name: 'Bookings',
    href: '/vendor-booking',
    icon: () => <span className="w-5 h-5 mr-3">📅</span>,
    current: true,
  },
  {
    name: 'Inventory',
    href: '/vendor-inventory',
    icon: () => <span className="w-5 h-5 mr-3">📦</span>,
    current: false,
  },
  {
    name: 'Earnings',
    href: '/vendor-earnings',
    icon: () => <span className="w-5 h-5 mr-3">💰</span>,
    current: false,
  },
  {
    name: 'Business Console',
    href: '/vendor-crm',
    icon: () => <span className="w-5 h-5 mr-3">💼</span>,
    current: false,
  },
];

function StatCard({ title, value, change, icon }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
      <div>{icon}</div>
      <div>
        <div className="font-bold text-lg">{value}</div>
        <div className="text-gray-500 text-sm">{title}</div>
        <div className="text-green-600 text-xs">{change}</div>
      </div>
    </div>
  );
}

function ExclamationIcon(props) {
  return <span {...props}>⚠️</span>;
}

export default function VendorBookingPage() {
  const VENDOR_ID = 'VD-001'; // Simulated vendor id
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      setLoading(true);
      const res = await fetch(`/api/bookings?vendorId=${VENDOR_ID}`);
      const allBookings = await res.json();
      setBookings(allBookings);
      setLoading(false);
    }
    fetchBookings();
  }, []);

  const updateBookingStatus = async (id, newStatus) => {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: newStatus }),
    });
    // Refresh bookings
    const res = await fetch(`/api/bookings?vendorId=${VENDOR_ID}`);
    const allBookings = await res.json();
    setBookings(allBookings);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3">
                  VP
                </div>
                <div>
                  <h3 className="font-medium">Venue Pros</h3>
                  <p className="text-sm text-gray-500">Platinum Vendor</p>
                </div>
              </div>
              <nav>
                <ul className="space-y-2">
                  {vendorNavItems.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} legacyBehavior>
                        <a
                          className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                            item.current
                              ? 'bg-blue-50 text-blue-600'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <item.icon className="w-5 h-5 mr-3" />
                          {item.name}
                        </a>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1">
            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard
                title="Total Earnings"
                value="$12,450"
                change="+12%"
                icon={<span className="h-6 w-6 text-green-500">💵</span>}
              />
              <StatCard
                title="Upcoming Bookings"
                value={bookings.length}
                change={bookings.filter(b => b.status === 'pending').length > 0 ? `+${bookings.filter(b => b.status === 'pending').length}` : '+0'}
                icon={<CalendarIcon className="h-6 w-6 text-blue-500" />}
              />
              <StatCard
                title="Inventory Alerts"
                value="3"
                change="+1"
                icon={<ExclamationIcon className="h-6 w-6 text-yellow-500" />}
              />
            </div>

            {/* Bookings content */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h1 className="text-2xl font-bold mb-8">Manage Bookings</h1>
              <div className="mb-6 flex space-x-2">
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">
                  All Bookings
                </button>
                <button className="px-4 py-2 bg-gray-200 rounded-lg">
                  Pending
                </button>
                <button className="px-4 py-2 bg-gray-200 rounded-lg">
                  Confirmed
                </button>
                <button className="px-4 py-2 bg-gray-200 rounded-lg">
                  Completed
                </button>
              </div>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center text-gray-500">Loading bookings...</div>
                ) : bookings.length === 0 ? (
                  <div className="text-gray-500">No bookings yet.</div>
                ) : (
                  bookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                          <h3 className="font-bold">{booking.service || booking.companyName}</h3>
                          <p className="text-gray-600">{booking.customer || 'Customer'}</p>
                        <p className="flex items-center text-sm mt-2">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {booking.date} at {booking.time}
                        </p>
                        <p>{booking.guests} guests</p>
                      </div>
                      <div className="text-right">
                          <p className="font-bold">${booking.price || '-'}</p>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                        }`}>
                            {booking.status || 'pending'}
                        </span>
                      </div>
                    </div>
                    {booking.status === 'pending' && (
                      <div className="flex space-x-2 mt-4">
                        <button 
                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                          className="flex items-center px-3 py-1 bg-green-500 text-white rounded-lg text-sm"
                        >
                          <CheckIcon className="h-4 w-4 mr-1" />
                          Accept
                        </button>
                        <button 
                          onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                          className="flex items-center px-3 py-1 bg-red-500 text-white rounded-lg text-sm"
                        >
                          <XMarkIcon className="h-4 w-4 mr-1" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}