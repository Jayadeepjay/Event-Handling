import { useState, useEffect } from 'react';
import {
  FunnelIcon,
  ClockIcon,
  CalendarIcon
} from '@heroicons/react/outline';

// Add emoji icon components for sidebar
function ChartBarIcon(props) { return <span {...props}>📊</span>; }
function UsersIcon(props) { return <span {...props}>👥</span>; }
function CashIcon(props) { return <span {...props}>💵</span>; }
function CalendarIconEmoji(props) { return <span {...props}>📅</span>; }
function TicketIcon(props) { return <span {...props}>🎟️</span>; }
function CogIcon(props) { return <span {...props}>⚙️</span>; }
function ShieldCheckIcon(props) { return <span {...props}>🛡️</span>; }
function TrendingUpIcon(props) { return <span {...props}>📈</span>; }
function BellIcon(props) { return <span {...props}>🔔</span>; }
function SearchIcon(props) { return <span {...props}>🔍</span>; }
function UserCircleIconEmoji(props) { return <span {...props}>👤</span>; }
function CheckCircleIconEmoji(props) { return <span {...props}>✅</span>; }
function XCircleIconEmoji(props) { return <span {...props}>❌</span>; }

export default function AdminGigApproval() {
  const [gigs, setGigs] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [selectedGig, setSelectedGig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const fetchGigs = async () => {
      setLoading(true);
      const res = await fetch('/api/gigs');
      const data = await res.json();
      setGigs(data);
      setLoading(false);
    };
    fetchGigs();
  }, [refresh]);

  const filteredGigs = gigs.filter(gig => filter === 'all' || gig.status === filter);

  const approveGig = async (id, vendorId, companyName) => {
    await fetch('/api/gigs', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'approved', vendorId, companyName })
    });
    setRefresh(r => r + 1);
  };

  const rejectGig = async (id) => {
    await fetch('/api/gigs', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'rejected' })
    });
    setRefresh(r => r + 1);
  };

  // Sidebar items
  const sidebarItems = [
    { id: 'overview', name: 'Overview', icon: ChartBarIcon, href: '/admin-dashboard' },
    { id: 'users', name: 'User Management', icon: UsersIcon },
    { id: 'customers', name: 'Customer Management', icon: UserCircleIconEmoji, href: '/admin-customermanage' },
    { id: 'vendors', name: 'Vendor Management', icon: ShieldCheckIcon, href: '/admin-vendormanage' },
    { id: 'gigapproval', name: 'Gig Approval', icon: TrendingUpIcon, href: '/admin-gig', current: true },
    { id: 'events', name: 'Event Management', icon: CalendarIconEmoji },
    { id: 'bookings', name: 'Bookings', icon: TicketIcon, href: '/admin-booking' },
    { id: 'payments', name: 'Payments', icon: CashIcon },
    { id: 'analytics', name: 'Analytics', icon: TrendingUpIcon },
    { id: 'settings', name: 'Settings', icon: CogIcon },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top navigation */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
              />
            </div>
            <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 relative">
              <BellIcon className="h-6 w-6" />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold mr-2">
                A
              </div>
              <span className="text-sm font-medium">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${
                      item.current ? 'bg-purple-50 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className={`mr-3 h-5 w-5 ${item.current ? 'text-purple-500' : 'text-gray-400'}`} />
                    {item.name}
                  </a>
                ) : (
                  <button
                    key={item.id}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100`}
                  >
                    <item.icon className="mr-3 h-5 w-5 text-gray-400" />
                    {item.name}
                  </button>
                )
              ))}
            </nav>
          </div>

          {/* Main content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h1 className="text-2xl font-bold mb-6 text-gray-900">Vendor Gig Approvals</h1>
              {/* Filters */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setFilter('pending')}
                    className={`px-4 py-2 rounded-lg font-semibold ${filter === 'pending' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => setFilter('approved')}
                    className={`px-4 py-2 rounded-lg font-semibold ${filter === 'approved' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}
                  >
                    Approved
                  </button>
                  <button
                    onClick={() => setFilter('rejected')}
                    className={`px-4 py-2 rounded-lg font-semibold ${filter === 'rejected' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}
                  >
                    Rejected
                  </button>
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg font-semibold ${filter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}
                  >
                    All
                  </button>
                </div>
                <div className="relative flex-1 max-w-md">
                  <SearchIcon className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search gigs..."
                    className="pl-10 pr-4 py-2 w-full border rounded-lg text-gray-900 placeholder-gray-400"
                  />
                </div>
              </div>
              {/* Gig List */}
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center text-gray-500">Loading gigs...</div>
                ) : filteredGigs.length > 0 ? (
                  filteredGigs.map(gig => (
                    <div key={gig.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-xl font-bold text-gray-900">{gig.companyName}</h2>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <span className="capitalize">{gig.category}</span>
                            <span className="mx-2">•</span>
                            <span>Submitted: {new Date(gig.submittedDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {gig.status === 'pending' && (
                            <>
                              <button
                                onClick={() => approveGig(gig.id, gig.vendorId, gig.companyName)}
                                className="bg-green-100 text-green-800 px-3 py-1 rounded-lg flex items-center font-semibold"
                              >
                                <CheckCircleIconEmoji className="h-4 w-4 mr-1" />
                                Approve
                              </button>
                              <button
                                onClick={() => rejectGig(gig.id)}
                                className="bg-red-100 text-red-800 px-3 py-1 rounded-lg flex items-center font-semibold"
                              >
                                <XCircleIconEmoji className="h-4 w-4 mr-1" />
                                Reject
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => setSelectedGig(gig)}
                            className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-semibold text-gray-900"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="text-gray-700 line-clamp-2">{gig.description}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                    <p className="text-gray-500">No gigs found matching your criteria</p>
                  </div>
                )}
              </div>
              {/* Gig Detail Modal */}
              {selectedGig && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h2 className="text-xl font-bold text-gray-900">{selectedGig.companyName}</h2>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <span className="capitalize">{selectedGig.category}</span>
                            <span className="mx-2">•</span>
                            <span>Submitted: {new Date(selectedGig.submittedDate).toLocaleString()}</span>
                          </div>
                        </div>
                        <button onClick={() => setSelectedGig(null)} className="text-gray-400 hover:text-gray-500">
                          <XCircleIconEmoji className="h-6 w-6" />
                        </button>
                      </div>
                      <div className="space-y-6">
                        {/* Vendor Info */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-medium mb-2 flex items-center text-gray-900">
                            <UserCircleIconEmoji className="h-5 w-5 mr-2 text-purple-600" />
                            Vendor Information
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-500">Vendor Name</p>
                              <p className="font-medium text-gray-900">{selectedGig.vendorName}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <p className="font-medium text-gray-900">{selectedGig.vendorEmail}</p>
                            </div>
                          </div>
                        </div>
                        {/* Gig Details */}
                        <div>
                          <h3 className="font-medium mb-2 text-gray-900">Description</h3>
                          <p className="text-gray-700">{selectedGig.description}</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h3 className="font-medium mb-2 text-gray-900">Address</h3>
                            <p className="text-gray-700">{selectedGig.address}</p>
                          </div>
                          <div>
                            <h3 className="font-medium mb-2 text-gray-900">Staff Count</h3>
                            <p className="text-gray-700">{selectedGig.staff}</p>
                          </div>
                        </div>
                        {/* Portfolio */}
                        {selectedGig.portfolio && selectedGig.portfolio.length > 0 && (
                          <div>
                            <h3 className="font-medium mb-2 text-gray-900">Portfolio Images</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                              {selectedGig.portfolio.split(',').map((img, index) => (
                                <div key={index} className="bg-gray-100 rounded-lg h-32 flex items-center justify-center">
                                  <span className="text-gray-400">Image {index + 1}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Approval Actions */}
                        {selectedGig.status === 'pending' && (
                          <div className="flex justify-end space-x-3 pt-4 border-t">
                            <button
                              onClick={() => {
                                approveGig(selectedGig.id, selectedGig.vendorId, selectedGig.companyName);
                                setSelectedGig(null);
                              }}
                              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                              Approve Gig
                            </button>
                            <button
                              onClick={() => {
                                rejectGig(selectedGig.id);
                                setSelectedGig(null);
                              }}
                              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                              Reject Gig
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}