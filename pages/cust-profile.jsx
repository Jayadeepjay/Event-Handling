import React, { useState } from 'react';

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
    href: '/booking',
    icon: () => <span className="w-5 h-5 mr-3">📅</span>,
    current: false,
  },
  {
    name: 'Profile',
    href: '/cust-profile',
    icon: () => <span className="w-5 h-5 mr-3">👤</span>,
    current: true,
  },
];

export default function CustomerProfile() {
  // Example profile data
  const profile = {
    name: 'John Doe',
    email: 'cust@jayevents.com',
    phone: '+1 234 567 8901',
    membership: 'Premium Member',
    joined: '2023-01-15',
    upcomingEvents: 2,
    avatar: 'JD',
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
                  {profile.avatar}
                </div>
                <div>
                  <h3 className="font-medium">{profile.name}</h3>
                  <p className="text-sm text-gray-500">{profile.membership}</p>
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

          {/* Main content: Profile */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-4">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Full Name</label>
                  <div className="font-medium text-lg">{profile.name}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Email</label>
                  <div className="font-medium text-lg">{profile.email}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Phone</label>
                  <div className="font-medium text-lg">{profile.phone}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Membership</label>
                  <div className="font-medium text-lg">{profile.membership}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Joined</label>
                  <div className="font-medium text-lg">{profile.joined}</div>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Upcoming Events</label>
                  <div className="font-medium text-lg">{profile.upcomingEvents}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 