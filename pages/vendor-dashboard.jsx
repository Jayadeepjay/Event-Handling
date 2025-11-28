import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CalendarIcon } from '@heroicons/react/24/outline';

const vendorNavItems = [
  {
    name: 'Overview',
    href: '/vendor-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">📊</span>,
    current: true,
  },
  {
    name: 'Bookings',
    href: '/vendor-booking',
    icon: () => <span className="w-5 h-5 mr-3">📅</span>,
    current: false,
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
  {
    name: 'Gig Creation',
    href: '/vendor-gig',
    icon: () => <span className="w-5 h-5 mr-3">📝</span>,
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

function CurrencyDollarIcon(props) {
  return <span {...props}>💵</span>;
}
function ExclamationIcon(props) {
  return <span {...props}>⚠️</span>;
}

const vendorTabs = [
  { id: 'overview', name: 'Overview' },
  { id: 'bookings', name: 'Bookings' },
  { id: 'inventory', name: 'Inventory' },
  { id: 'earnings', name: 'Earnings' },
];

function VendorOverview() {
  const [message, setMessage] = useState(null);
  useEffect(() => {
    async function fetchMessage() {
      const res = await fetch('/api/gigs?vendorId=VD-001');
      if (res.ok) {
        const data = await res.json();
        if (data.message) setMessage(data.message);
      }
    }
    fetchMessage();
  }, []);
  const dismiss = async () => {
    await fetch('/api/gigs', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vendorId: 'VD-001' }) });
    setMessage(null);
  };
  return (
    <div>
      {message && (
        <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-6 flex justify-between items-center">
          <span>{message}</span>
          <button onClick={dismiss} className="ml-4 text-green-900 font-bold">Dismiss</button>
        </div>
      )}
      Overview content goes here.
    </div>
  );
}
function VendorBookings() {
  return <div>Bookings content goes here.</div>;
}
function VendorInventory() {
  return <div>Inventory content goes here.</div>;
}
function VendorEarnings() {
  return <div>Earnings content goes here.</div>;
}

export default function VendorDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    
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
                  icon={<CurrencyDollarIcon className="h-6 w-6 text-green-500" />}
                />
                <StatCard
                  title="Upcoming Bookings"
                  value="8"
                  change="+2"
                  icon={<CalendarIcon className="h-6 w-6 text-blue-500" />}
                />
                <StatCard
                  title="Inventory Alerts"
                  value="3"
                  change="+1"
                  icon={<ExclamationIcon className="h-6 w-6 text-yellow-500" />}
                />
              </div>
              
              {/* Tab navigation */}
              <div className="bg-white rounded-xl shadow-sm mb-6">
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex">
                    {vendorTabs.map((tab) => (
                      <button
                        key={tab.name}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {tab.name}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
              
              {/* Tab content */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                {activeTab === 'overview' && <VendorOverview />}
                {activeTab === 'bookings' && <VendorBookings />}
                {activeTab === 'inventory' && <VendorInventory />}
                {activeTab === 'earnings' && <VendorEarnings />}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }