import { useState, useEffect } from 'react';
import {
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  XCircleIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  ArrowPathIcon,
  PlusIcon,
  ClockIcon,
  CurrencyDollarIcon,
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
function TrendingUpIconEmoji(props) { return <span {...props}>📈</span>; }
function BellIcon(props) { return <span {...props}>🔔</span>; }
function SearchIcon(props) { return <span {...props}>🔍</span>; }

export default function VendorManagementPage() {
  // State management
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    searchQuery: ''
  });

  // Fetch vendors data
  useEffect(() => {
    // Simulated API call
    const fetchVendors = async () => {
      const mockVendors = [
        {
          id: 'VD-001',
          name: 'Grand Venue Co.',
          email: 'contact@grandvenue.com',
          phone: '+1 (555) 123-4567',
          category: 'Venue',
          status: 'approved',
          rating: 4.8,
          joinDate: '2023-01-15',
          earnings: 45200,
          services: ['Weddings', 'Corporate Events']
        },
        {
          id: 'VD-002',
          name: 'Elite Catering',
          email: 'info@elitecatering.com',
          phone: '+1 (555) 987-6543',
          category: 'Catering',
          status: 'pending',
          rating: 4.5,
          joinDate: '2023-03-22',
          earnings: 28700,
          services: ['Buffet', 'Plated Meals']
        },
        // More vendor data...
      ];
      setVendors(mockVendors);
      setFilteredVendors(mockVendors);
    };
    
    fetchVendors();
  }, []);

  // Apply filters
  useEffect(() => {
    let result = vendors;
    
    if (filters.status !== 'all') {
      result = result.filter(v => v.status === filters.status);
    }
    
    if (filters.category !== 'all') {
      result = result.filter(v => v.category === filters.category);
    }
    
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(v => 
        v.name.toLowerCase().includes(query) || 
        v.email.toLowerCase().includes(query) ||
        v.id.toLowerCase().includes(query)
      );
    }
    
    setFilteredVendors(result);
  }, [filters, vendors]);

  // Vendor actions
  const approveVendor = (id) => {
    setVendors(vendors.map(v => 
      v.id === id ? { ...v, status: 'approved' } : v
    ));
  };

  const rejectVendor = (id) => {
    setVendors(vendors.map(v => 
      v.id === id ? { ...v, status: 'rejected' } : v
    ));
  };

  const deleteVendor = (id) => {
    setVendors(vendors.filter(v => v.id !== id));
  };

  const saveVendor = (updatedVendor) => {
    if (updatedVendor.id) {
      // Update existing
      setVendors(vendors.map(v => 
        v.id === updatedVendor.id ? updatedVendor : v
      ));
    } else {
      // Add new
      setVendors([...vendors, {
        ...updatedVendor,
        id: `VD-${Math.floor(1000 + Math.random() * 9000)}`,
        joinDate: new Date().toISOString().split('T')[0]
      }]);
    }
    setIsModalOpen(false);
  };

  // Sidebar items
  const sidebarItems = [
    { id: 'overview', name: 'Overview', icon: ChartBarIconEmoji, href: '/admin-dashboard' },
    { id: 'users', name: 'User Management', icon: UsersIcon },
    { id: 'vendors', name: 'Vendor Management', icon: ShieldCheckIcon, href: '/admin-vendormanage', current: true },
    { id: 'events', name: 'Event Management', icon: CalendarIconEmoji },
    { id: 'bookings', name: 'Bookings', icon: TicketIcon, href: '/admin-booking' },
    { id: 'payments', name: 'Payments', icon: CashIcon },
    { id: 'analytics', name: 'Analytics', icon: TrendingUpIconEmoji },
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
                title="Total Vendors" 
                value={vendors.length} 
                icon={<UserCircleIcon className="h-6 w-6 text-blue-500" />}
              />
              <StatCard 
                title="Pending Approval" 
                value={vendors.filter(v => v.status === 'pending').length} 
                icon={<ClockIcon className="h-6 w-6 text-yellow-500" />}
              />
              <StatCard 
                title="Top Earner" 
                value={`$${Math.max(...vendors.map(v => v.earnings || 0)).toLocaleString()}`} 
                icon={<CurrencyDollarIcon className="h-6 w-6 text-green-500" />}
              />
              <StatCard 
                title="Avg. Rating" 
                value={vendors.length > 0 ? (vendors.reduce((sum, v) => sum + v.rating, 0) / vendors.length) : 0} 
                icon={<ChartBarIcon className="h-6 w-6 text-purple-500" />} 
                isRating={true}
              />
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <SearchIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search vendors..."
                  className="pl-10 pr-4 py-2 w-full border rounded-lg"
                  onChange={(e) => setFilters({...filters, searchQuery: e.target.value})}
                />
              </div>
              
              <select
                className="border rounded-lg px-3 py-2"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="all">All Statuses</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
                <option value="suspended">Suspended</option>
              </select>

              <select
                className="border rounded-lg px-3 py-2"
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                <option value="all">All Categories</option>
                <option value="Venue">Venue</option>
                <option value="Catering">Catering</option>
                <option value="Photography">Photography</option>
                <option value="Entertainment">Entertainment</option>
              </select>

              <button className="flex items-center justify-center border rounded-lg px-3 py-2">
                <FunnelIcon className="h-5 w-5 mr-2" />
                Advanced Filters
              </button>
            </div>

            {/* Vendors Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Vendor ID</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Rating</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Earnings</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredVendors.map(vendor => (
                    <tr key={vendor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{vendor.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium">{vendor.name}</div>
                        <div className="text-xs text-gray-500">{vendor.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{vendor.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={vendor.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="font-medium mr-1">{vendor.rating}</span>
                          <div className="text-yellow-400">★</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-bold">
                        ${vendor.earnings.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedVendor(vendor);
                            setIsModalOpen(true);
                          }}
                          className="text-purple-600 hover:text-purple-900"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        {vendor.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => approveVendor(vendor.id)}
                              className="text-green-600 hover:text-green-900"
                            >
                              <CheckCircleIcon className="h-5 w-5" />
                            </button>
                            <button 
                              onClick={() => rejectVendor(vendor.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <XCircleIcon className="h-5 w-5" />
                            </button>
                          </>
                        )}
                        <button 
                          onClick={() => {
                            if (confirm(`Delete vendor ${vendor.name}?`)) {
                              deleteVendor(vendor.id);
                            }
                          }}
                          className="text-red-600 hover:text-red-900"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Vendor Edit/Add Modal */}
            {isModalOpen && (
              <VendorModal
                vendor={selectedVendor}
                onClose={() => setIsModalOpen(false)}
                onSave={saveVendor}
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
    approved: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    rejected: 'bg-red-100 text-red-800',
    suspended: 'bg-gray-100 text-gray-800'
  };
  
  return (
    <span className={`px-2 py-1 text-xs rounded-full ${colors[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// Component: Stat Card
function StatCard({ title, value, icon, isRating = false }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1 text-gray-900">
            {isRating ? value.toFixed(1) : value}
            {isRating && <span className="text-sm text-gray-400 ml-1">/5.0</span>}
          </p>
        </div>
        <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

// Component: Vendor Modal
function VendorModal({ vendor, onClose, onSave }) {
  const [formData, setFormData] = useState(vendor || {
    name: '',
    email: '',
    phone: '',
    category: 'Venue',
    status: 'pending',
    services: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {vendor ? `Edit ${vendor.name}` : 'Add New Vendor'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vendor Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="Venue">Venue</option>
                  <option value="Catering">Catering</option>
                  <option value="Photography">Photography</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                  <option value="suspended">Suspended</option>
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
                {vendor ? 'Save Changes' : 'Add Vendor'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}