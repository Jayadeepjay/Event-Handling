import { useState, useEffect } from 'react';
import {
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChartBarIcon,
  UserIcon,
  BuildingStorefrontIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  XIcon
} from '@heroicons/react/24/outline';

// Emoji icon components for sidebar
function TicketIcon(props) { return <span {...props}>🎟️</span>; }
function ChartBarIconEmoji(props) { return <span {...props}>📊</span>; }
function UsersIcon(props) { return <span {...props}>👥</span>; }
function CashIcon(props) { return <span {...props}>💵</span>; }
function CalendarIconEmoji(props) { return <span {...props}>📅</span>; }
function CogIcon(props) { return <span {...props}>⚙️</span>; }
function ShieldCheckIcon(props) { return <span {...props}>🛡️</span>; }
function TrendingUpIcon(props) { return <span {...props}>📈</span>; }
function BellIcon(props) { return <span {...props}>🔔</span>; }
function SearchIcon(props) { return <span {...props}>🔍</span>; }

export default function AdminBookingDashboard() {
  // State management
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all',
    dateRange: 'all',
    searchQuery: '',
    vendorFilter: 'all',
    paymentFilter: 'all'
  });
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'calendar'
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    pendingActions: 0,
    completedBookings: 0
  });

  // Fetch all bookings (simulated)
  useEffect(() => {
    const fetchData = async () => {
      // Simulated API response
      const mockData = [
        {
          id: 'BK-1001',
          customer: { id: 'CU-101', name: 'Alex Johnson', email: 'alex@example.com' },
          vendor: { id: 'VD-201', name: 'Grand Venue Co.', type: 'Venue' },
          service: 'Wedding Package',
          date: '2023-12-15',
          time: '18:00',
          guests: 120,
          status: 'confirmed',
          paymentStatus: 'paid',
          amount: 6500,
          createdAt: '2023-11-01T10:00:00Z'
        },
        // More mock data...
      ];
      setBookings(mockData);
      calculateStats(mockData);
    };
    fetchData();
  }, []);

  // Calculate statistics
  const calculateStats = (data) => {
    setStats({
      totalBookings: data.length,
      totalRevenue: data.reduce((sum, b) => sum + b.amount, 0),
      pendingActions: data.filter(b => ['pending', 'disputed'].includes(b.status)).length,
      completedBookings: data.filter(b => b.status === 'completed').length
    });
  };

  // Filter bookings
  const filteredBookings = bookings.filter(booking => {
    if (filters.status !== 'all' && booking.status !== filters.status) return false;
    if (filters.paymentFilter !== 'all' && booking.paymentStatus !== filters.paymentFilter) return false;
    if (filters.vendorFilter !== 'all' && booking.vendor.id !== filters.vendorFilter) return false;
    if (filters.searchQuery && 
        !booking.id.toLowerCase().includes(filters.searchQuery) &&
        !booking.customer.name.toLowerCase().includes(filters.searchQuery) &&
        !booking.vendor.name.toLowerCase().includes(filters.searchQuery)) return false;
    return true;
  });

  // Handle booking updates
  const updateBooking = (id, updates) => {
    const updated = bookings.map(b => 
      b.id === id ? { ...b, ...updates } : b
    );
    setBookings(updated);
    calculateStats(updated);
  };

  // Delete booking
  const deleteBooking = (id) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    calculateStats(updated);
  };

  // Sidebar items
  const sidebarItems = [
    { id: 'overview', name: 'Overview', icon: ChartBarIconEmoji, href: '/admin-dashboard' },
    { id: 'users', name: 'User Management', icon: UsersIcon },
    { id: 'vendors', name: 'Vendor Management', icon: ShieldCheckIcon },
    { id: 'events', name: 'Event Management', icon: CalendarIconEmoji },
    { id: 'bookings', name: 'Bookings', icon: TicketIcon, href: '/admin-booking', current: true },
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
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <StatCard 
                title="Total Bookings" 
                value={stats.totalBookings} 
                icon={<ChartBarIcon className="h-6 w-6 text-blue-500" />}
                change="+12%"
              />
              <StatCard 
                title="Total Revenue" 
                value={`$${stats.totalRevenue.toLocaleString()}`} 
                icon={<CurrencyDollarIcon className="h-6 w-6 text-green-500" />}
                change="+18%"
              />
              <StatCard 
                title="Pending Actions" 
                value={stats.pendingActions} 
                icon={<ClockIcon className="h-6 w-6 text-yellow-500" />}
              />
              <StatCard 
                title="Completed" 
                value={stats.completedBookings} 
                icon={<CheckCircleIcon className="h-6 w-6 text-purple-500" />}
              />
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <SearchIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search bookings..."
                  className="pl-10 pr-4 py-2 w-full border rounded-lg text-gray-900 placeholder-gray-400"
                  onChange={(e) => setFilters({...filters, searchQuery: e.target.value.toLowerCase()})}
                />
              </div>
              
              <select
                className="border rounded-lg px-3 py-2 text-gray-900"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
                <option value="disputed">Disputed</option>
              </select>

              <select
                className="border rounded-lg px-3 py-2 text-gray-900"
                value={filters.paymentFilter}
                onChange={(e) => setFilters({...filters, paymentFilter: e.target.value})}
              >
                <option value="all">All Payments</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="refunded">Refunded</option>
              </select>

              <select
                className="border rounded-lg px-3 py-2 text-gray-900"
                value={filters.vendorFilter}
                onChange={(e) => setFilters({...filters, vendorFilter: e.target.value})}
              >
                <option value="all">All Vendors</option>
                {[...new Set(bookings.map(b => b.vendor.id))].map(id => (
                  <option key={id} value={id} className="text-gray-900">
                    {bookings.find(b => b.vendor.id === id)?.vendor.name}
                  </option>
                ))}
              </select>

              <button className="flex items-center justify-center border rounded-lg px-3 py-2 text-gray-800 hover:text-purple-700">
                <FunnelIcon className="h-5 w-5 mr-2" />
                More Filters
              </button>
            </div>

            {/* Main Content */}
            {viewMode === 'table' ? (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Booking ID</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Vendor</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Date/Time</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredBookings.map(booking => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{booking.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                          <div className="flex items-center">
                            <UserIcon className="h-4 w-4 mr-2 text-gray-400" />
                            <div>
                              <div className="font-semibold text-gray-900">{booking.customer.name}</div>
                              <div className="text-xs text-gray-500">{booking.customer.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                          <div className="flex items-center">
                            <BuildingStorefrontIcon className="h-4 w-4 mr-2 text-gray-400" />
                            <div className="font-semibold text-gray-900">{booking.vendor.name}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                          <div>{new Date(booking.date).toLocaleDateString()}</div>
                          <div className="text-xs text-gray-500">{booking.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-900">
                          ${booking.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
                          <button 
                            onClick={() => {
                              setSelectedBooking(booking);
                              setIsModalOpen(true);
                            }}
                            className="text-purple-700 hover:text-purple-900 font-semibold"
                          >
                            <PencilIcon className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm(`Delete booking ${booking.id}?`)) {
                                deleteBooking(booking.id);
                              }
                            }}
                            className="text-red-700 hover:text-red-900 font-semibold"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="h-96 flex items-center justify-center">
                  <p className="text-gray-700 font-semibold">Calendar View Placeholder</p>
                </div>
              </div>
            )}

            {/* Edit Modal */}
            {isModalOpen && selectedBooking && (
              <EditBookingModal
                booking={selectedBooking}
                onClose={() => setIsModalOpen(false)}
                onSave={(updated) => {
                  updateBooking(selectedBooking.id, updated);
                  setIsModalOpen(false);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Component: Status Badge
function StatusBadge({ status }) {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
    disputed: 'bg-orange-100 text-orange-800'
  };
  
  return (
    <span className={`px-2 py-1 text-xs rounded-full ${colors[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// Component: Stat Card
function StatCard({ title, value, icon, change }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
          {icon}
        </div>
      </div>
      {change && (
        <p className="text-sm mt-2 flex items-center text-green-500">
          <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
          {change}
        </p>
      )}
    </div>
  );
}

// Component: Edit Booking Modal
function EditBookingModal({ booking, onClose, onSave }) {
  const [formData, setFormData] = useState(booking);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Edit Booking #{booking.id}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Customer Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
                <div className="p-2 border rounded-lg bg-gray-50 flex items-center">
                  <UserIcon className="h-5 w-5 mr-2 text-gray-400" />
                  <div>
                    <p className="font-medium">{booking.customer.name}</p>
                    <p className="text-sm text-gray-500">{booking.customer.email}</p>
                  </div>
                </div>
              </div>
              
              {/* Vendor Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vendor</label>
                <div className="p-2 border rounded-lg bg-gray-50 flex items-center">
                  <BuildingStorefrontIcon className="h-5 w-5 mr-2 text-gray-400" />
                  <div>
                    <p className="font-medium">{booking.vendor.name}</p>
                    <p className="text-sm text-gray-500">{booking.vendor.type}</p>
                  </div>
                </div>
              </div>
              
              {/* Date/Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                  <option value="disputed">Disputed</option>
                </select>
              </div>
              
              {/* Payment Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment</label>
                <select
                  value={formData.paymentStatus}
                  onChange={(e) => setFormData({...formData, paymentStatus: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="refunded">Refunded</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}