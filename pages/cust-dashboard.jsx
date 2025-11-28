import React, { useState } from 'react';

const customerNavItems = [
  {
    name: 'Dashboard',
    href: '/cust-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">🏠</span>,
    current: true,
  },
  {
    name: 'Events',
    href: '/cust-events',
    icon: () => <span className="w-5 h-5 mr-3">🎉</span>,
    current: false,
  },
  {
    name: 'Booking',
    href: '/cust-booking',
    icon: () => <span className="w-5 h-5 mr-3">📅</span>,
    current: false,
  },
  {
    name: 'Profile',
    href: '/cust-profile',
    icon: () => <span className="w-5 h-5 mr-3">👤</span>,
    current: false,
  },
];

const upcomingEvents = [
  {
    id: 1,
    name: 'Birthday Bash',
    date: '2024-08-01',
    location: 'Banquet Hall, City Center',
  },
  {
    id: 2,
    name: 'Wedding Reception',
    date: '2024-08-15',
    location: 'Grand Palace',
  },
];

const recommendations = [
  {
    id: 1,
    name: 'Premium Catering',
    description: 'Top-rated catering services for your events.',
  },
  {
    id: 2,
    name: 'Live Music Band',
    description: 'Book the best live bands for your parties.',
  },
  {
    id: 3,
    name: 'Event Photography',
    description: 'Capture your moments with professional photographers.',
  },
  {
    id: 4,
    name: 'Decor & Lighting',
    description: 'Transform your venue with creative decor and lighting solutions.',
  },
  {
    id: 5,
    name: 'Event Planning',
    description: 'Professional event planners to manage every detail.',
  },
  {
    id: 6,
    name: 'DJ & Entertainment',
    description: 'Hire top DJs and entertainers for a lively event.',
  },
  {
    id: 7,
    name: 'Custom Invitations',
    description: 'Design and print beautiful custom invitations for your guests.',
  },
  {
    id: 8,
    name: 'Transportation',
    description: 'Arrange guest transportation with premium vehicles.',
  },
  {
    id: 9,
    name: 'Security Services',
    description: 'Ensure safety with professional event security staff.',
  },
];

function EventCard({ event }) {
  return (
    <div className="p-4 bg-purple-50 rounded-lg shadow">
      <h4 className="font-bold text-purple-700 mb-1">{event.name}</h4>
      <div className="text-sm text-gray-600 mb-1">Date: {event.date}</div>
      <div className="text-sm text-gray-600">Location: {event.location}</div>
    </div>
  );
}

function ServiceCard({ service }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h4 className="font-bold text-purple-700 mb-1">{service.name}</h4>
      <div className="text-sm text-gray-600">{service.description}</div>
    </div>
  );
}

export default function CustomerDashboard() {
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
              {/* Welcome card */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl shadow-lg text-white p-6 mb-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
                    <p className="opacity-90 mb-4">
                      Your next event is in 3 days. Get ready for an amazing experience!
                    </p>
                    <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                      View Details
                    </button>
                  </div>
                  <div className="w-24 h-24">
                    <img src="/party-illustration.svg" alt="Celebration" />
                  </div>
                </div>
              </div>
              
              {/* Upcoming events */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">Upcoming Events</h3>
                  <button className="text-purple-600 text-sm font-medium hover:text-purple-700">
                    View All
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
              
              {/* Recommendations */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-6">Recommended For You</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendations.map((item) => (
                    <ServiceCard key={item.id} service={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }