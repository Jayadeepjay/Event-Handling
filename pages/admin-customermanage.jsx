import { useState, useEffect } from 'react';
import {
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserCircleIcon,
  ChartBarIcon,
  ClockIcon,
  ArrowPathIcon,
  PlusIcon,
  CheckCircleIcon,
  XCircleIcon,
  ShieldCheckIcon,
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

export default function CustomerManagementPage() {
  // State management
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    membership: 'all',
    searchQuery: ''
  });

  // Fetch customers data
  useEffect(() => {
    // Simulated API call
    const fetchCustomers = async () => {
      const mockCustomers = [
        {
          id: 'CU-001',
          name: 'Alex Johnson',
          email: 'alex@example.com',
          phone: '+1 (555) 123-4567',
          joinDate: '2023-01-15',
          lastActive: '2023-11-20',
          status: 'active',
          membership: 'premium',
          totalBookings: 12,
          totalSpent: 8500,
          notes: 'Prefers email communication'
        },
        {
          id: 'CU-002',
          name: 'Sarah Williams',
          email: 'sarah@example.com',
          phone: '+1 (555) 987-6543',
          joinDate: '2023-03-22',
          lastActive: '2023-11-15',
          status: 'inactive',
          membership: 'basic',
          totalBookings: 3,
          totalSpent: 2100,
          notes: 'Interested in wedding packages'
        },
        // More customer data...
      ];
      setCustomers(mockCustomers);
      setFilteredCustomers(mockCustomers);
    };
    
    fetchCustomers();
  }, []);

  // Apply filters
  useEffect(() => {
    let result = customers;
    
    if (filters.status !== 'all') {
      result = result.filter(c => c.status === filters.status);
    }
    
    if (filters.membership !== 'all') {
      result = result.filter(c => c.membership === filters.membership);
    }
    
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.email.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query)
      );
    }
    
    setFilteredCustomers(result);
  }, [filters, customers]);

  // Customer actions
  const activateCustomer = (id) => {
    setCustomers(customers.map(c => 
      c.id === id ? { ...c, status: 'active' } : c
    ));
  };

  const deactivateCustomer = (id) => {
    setCustomers(customers.map(c => 
      c.id === id ? { ...c, status: 'inactive' } : c
    ));
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(c => c.id !== id));
  };

  const saveCustomer = (updatedCustomer) => {
    if (updatedCustomer.id) {
      // Update existing
      setCustomers(customers.map(c => 
        c.id === updatedCustomer.id ? updatedCustomer : c
      ));
    } else {
      // Add new
      setCustomers([...customers, {
        ...updatedCustomer,
        id: `CU-${Math.floor(1000 + Math.random() * 9000)}`,
        joinDate: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0]
      }]);
    }
    setIsModalOpen(false);
  };

  // Sidebar items
  const sidebarItems = [
    { id: 'overview', name: 'Overview', icon: ChartBarIconEmoji, href: '/admin-dashboard' },
    { id: 'users', name: 'User Management', icon: UsersIcon },
    { id: 'customers', name: 'Customer Management', icon: UserCircleIcon, href: '/admin-customermanage', current: true },
    { id: 'vendors', name: 'Vendor Management', icon: ShieldCheckIcon, href: '/admin-vendormanage' },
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
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-bold flex items-center text-gray-900">
                <UserCircleIcon className="h-6 w-6 mr-2 text-purple-700" />
                Customer Management
              </h1>
              <div className="flex space-x-3">
                <button 
                  onClick={() => {
                    setSelectedCustomer(null);
                    setIsModalOpen(true);
                  }}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Add Customer
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <StatCard 
                title="Total Customers" 
                value={customers.length} 
                icon={<UserCircleIcon className="h-6 w-6 text-blue-500" />}
              />
              <StatCard 
                title="Active Customers" 
                value={customers.filter(c => c.status === 'active').length} 
                icon={<CheckCircleIcon className="h-6 w-6 text-green-500" />}
              />
              <StatCard 
                title="Total Revenue" 
                value={`$${customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}`} 
                icon={<ChartBarIcon className="h-6 w-6 text-purple-500" />}
              />
              <StatCard 
                title="Avg. Bookings" 
                value={customers.length > 0 ? (customers.reduce((sum, c) => sum + c.totalBookings, 0) / customers.length) : 0} 
                icon={<ChartBarIcon className="h-6 w-6 text-yellow-500" />} 
                isDecimal={true}
              />
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <SearchIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="pl-10 pr-4 py-2 w-full border rounded-lg text-gray-900 placeholder-gray-400"
                  onChange={(e) => setFilters({...filters, searchQuery: e.target.value})}
                />
              </div>
              
              <select
                className="border rounded-lg px-3 py-2 text-gray-900"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="flagged">Flagged</option>
              </select>

              <select
                className="border rounded-lg px-3 py-2 text-gray-900"
                value={filters.membership}
                onChange={(e) => setFilters({...filters, membership: e.target.value})}
              >
                <option value="all">All Memberships</option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
                <option value="vip">VIP</option>
              </select>

              <button className="flex items-center justify-center border rounded-lg px-3 py-2 text-gray-800 hover:text-purple-700">
                <FunnelIcon className="h-5 w-5 mr-2" />
                Advanced Filters
              </button>
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Customer ID</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Bookings</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Spent</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredCustomers.map(customer => (
                    <tr key={customer.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{customer.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-gray-900">{customer.name}</div>
                        <div className="text-xs text-gray-500">
                          Joined: {new Date(customer.joinDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <EnvelopeIcon className="h-4 w-4 mr-1 text-gray-400" />
                          {customer.email}
                        </div>
                        <div className="flex items-center text-sm mt-1 text-gray-900">
                          <PhoneIcon className="h-4 w-4 mr-1 text-gray-400" />
                          {customer.phone}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={customer.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                        {customer.totalBookings}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-900">
                        ${customer.totalSpent.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedCustomer(customer);
                            setIsModalOpen(true);
                          }}
                          className="text-purple-700 hover:text-purple-900 font-semibold"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        {customer.status === 'inactive' ? (
                          <button 
                            onClick={() => activateCustomer(customer.id)}
                            className="text-green-700 hover:text-green-900 font-semibold"
                          >
                            <CheckCircleIcon className="h-5 w-5" />
                          </button>
                        ) : (
                          <button 
                            onClick={() => deactivateCustomer(customer.id)}
                            className="text-yellow-700 hover:text-yellow-900 font-semibold"
                          >
                            <XCircleIcon className="h-5 w-5" />
                          </button>
                        )}
                        <button 
                          onClick={() => {
                            if (confirm(`Delete customer ${customer.name}?`)) {
                              deleteCustomer(customer.id);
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

            {/* Customer Edit/Add Modal */}
            {isModalOpen && (
              <CustomerModal
                customer={selectedCustomer}
                onClose={() => setIsModalOpen(false)}
                onSave={saveCustomer}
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
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-yellow-100 text-yellow-800',
    flagged: 'bg-red-100 text-red-800'
  };
  
  return (
    <span className={`px-2 py-1 text-xs rounded-full ${colors[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// Component: Stat Card
function StatCard({ title, value, icon, isDecimal = false }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1">
            {isDecimal ? Number(value).toFixed(1) : value}
          </p>
        </div>
        <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

// Component: Customer Modal
function CustomerModal({ customer, onClose, onSave }) {
  const [formData, setFormData] = useState(customer || {
    name: '',
    email: '',
    phone: '',
    status: 'active',
    membership: 'basic',
    notes: ''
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
            <h2 className="text-xl font-bold">
              {customer ? `Edit ${customer.name}` : 'Add New Customer'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Membership</label>
                <select
                  value={formData.membership}
                  onChange={(e) => setFormData({...formData, membership: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="flagged">Flagged</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full p-2 border rounded-lg"
                rows="3"
              />
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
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
                {customer ? 'Save Changes' : 'Add Customer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}