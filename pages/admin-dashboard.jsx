import { useState, useEffect } from 'react';

// Emoji icon components to replace heroicons
function ChartBarIcon(props) { return <span {...props}>📊</span>; }
function UsersIcon(props) { return <span {...props}>👥</span>; }
function CashIcon(props) { return <span {...props}>💵</span>; }
function CalendarIcon(props) { return <span {...props}>📅</span>; }
function TicketIcon(props) { return <span {...props}>🎟️</span>; }
function CogIcon(props) { return <span {...props}>⚙️</span>; }
function ShieldCheckIcon(props) { return <span {...props}>🛡️</span>; }
function TrendingUpIcon(props) { return <span {...props}>📈</span>; }
function BellIcon(props) { return <span {...props}>🔔</span>; }
function SearchIcon(props) { return <span {...props}>🔍</span>; }
function UserCircleIcon(props) { return <span {...props}>👤</span>; }

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);

  // Fetch dashboard data
  useEffect(() => {
    // Simulate API calls with mock data
    setStats({
      users: 1200,
      vendors: 45,
      revenue: 50000,
      approvals: 3,
      revenueData: [10000, 12000, 15000, 13000, 5000]
    });
    setRecentActivities([
      { id: 1, initials: 'JD', user: 'John Doe', action: 'Created a new event', time: '2h ago' },
      { id: 2, initials: 'AS', user: 'Alice Smith', action: 'Approved a vendor', time: '4h ago' }
    ]);
    setPendingApprovals([
      { id: 1, initials: 'MK', name: 'Mike King', type: 'Vendor Registration' },
      { id: 2, initials: 'LS', name: 'Linda Scott', type: 'Event Approval' }
    ]);
  }, []);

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
              {[
                { id: 'overview', name: 'Overview', icon: ChartBarIcon },
                { id: 'users', name: 'User Management', icon: UsersIcon },
                { id: 'customers', name: 'Customer Management', icon: UserCircleIcon, href: '/admin-customermanage' },
                { id: 'vendors', name: 'Vendor Management', icon: ShieldCheckIcon, href: '/admin-vendormanage' },
                { id: 'gigapproval', name: 'Gig Approval', icon: TrendingUpIcon, href: '/admin-gig' },
                { id: 'events', name: 'Event Management', icon: CalendarIcon },
                { id: 'bookings', name: 'Bookings', icon: TicketIcon, href: '/admin-booking' },
                { id: 'payments', name: 'Payments', icon: CashIcon },
                { id: 'analytics', name: 'Analytics', icon: TrendingUpIcon },
                { id: 'settings', name: 'Settings', icon: CogIcon },
              ].map((item) => (
                item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100`}
                  >
                    <item.icon className={`mr-3 h-5 w-5 text-gray-400`} />
                    {item.name}
                  </a>
                ) : (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${
                      activeTab === item.id
                        ? 'bg-purple-50 text-purple-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className={`mr-3 h-5 w-5 ${
                      activeTab === item.id ? 'text-purple-500' : 'text-gray-400'
                    }`} />
                    {item.name}
                  </button>
                )
              ))}
            </nav>
          </div>

          {/* Main content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard
                    title="Total Users"
                    value={stats?.users || '--'}
                    change="+12%"
                    icon={<UsersIcon className="h-6 w-6 text-blue-500" />}
                    color="blue"
                  />
                  <StatCard
                    title="Active Vendors"
                    value={stats?.vendors || '--'}
                    change="+5%"
                    icon={<ShieldCheckIcon className="h-6 w-6 text-green-500" />}
                    color="green"
                  />
                  <StatCard
                    title="Monthly Revenue"
                    value={stats?.revenue ? `$${stats.revenue.toLocaleString()}` : '--'}
                    change="+18%"
                    icon={<CashIcon className="h-6 w-6 text-purple-500" />}
                    color="purple"
                  />
                  <StatCard
                    title="Pending Approvals"
                    value={stats?.approvals || '--'}
                    change="+3"
                    icon={<CalendarIcon className="h-6 w-6 text-yellow-500" />}
                    color="yellow"
                  />
                </div>

                {/* Recent activities and approvals */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent activities */}
                  <div className="bg-white shadow-sm rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
                    </div>
                    <div className="divide-y divide-gray-200">
                      {recentActivities.length > 0 ? (
                        recentActivities.map((activity) => (
                          <ActivityItem key={activity.id} activity={activity} />
                        ))
                      ) : (
                        <div className="p-6 text-center text-gray-500">
                          No recent activities
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pending approvals */}
                  <div className="bg-white shadow-sm rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                      <h3 className="text-lg font-semibold text-gray-900">Pending Approvals</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {pendingApprovals.length} pending
                      </span>
                    </div>
                    <div className="divide-y divide-gray-200">
                      {pendingApprovals.length > 0 ? (
                        pendingApprovals.map((approval) => (
                          <ApprovalItem 
                            key={approval.id} 
                            approval={approval} 
                            onApprove={() => handleApproval(approval.id, true)}
                            onReject={() => handleApproval(approval.id, false)}
                          />
                        ))
                      ) : (
                        <div className="p-6 text-center text-gray-500">
                          No pending approvals
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Revenue chart */}
                <div className="bg-white shadow-sm rounded-xl overflow-hidden p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Overview</h3>
                  <div className="h-80">
                    <RevenueChart data={stats?.revenueData || []} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && <UserManagement />}
            {activeTab === 'customers' && <CustomerManagement />}
            {activeTab === 'vendors' && <VendorManagement />}
            {activeTab === 'events' && <EventManagement />}
            {activeTab === 'bookings' && <BookingManagement />}
            {activeTab === 'payments' && <PaymentManagement />}
            {activeTab === 'analytics' && <AnalyticsDashboard />}
            {activeTab === 'settings' && <SystemSettings />}
          </div>
        </div>
      </div>
    </div>
  );
}

// Component for stat cards
function StatCard({ title, value, change, icon, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    purple: 'bg-purple-50 text-purple-700',
    yellow: 'bg-yellow-50 text-yellow-700',
  };

  return (
    <div className="bg-white shadow-sm rounded-xl overflow-hidden">
      <div className="px-6 py-5 flex items-center">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <div className="flex items-baseline">
            <p className="text-2xl font-semibold">{value}</p>
            {change && (
              <span className="ml-2 text-xs font-medium text-green-500">
                {change}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Component for activity items
function ActivityItem({ activity }) {
  return (
    <div className="px-6 py-4">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
            {activity.initials && (
              <span className="text-gray-600 font-medium">{activity.initials}</span>
            )}
          </div>
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-900">{activity.user}</p>
          <p className="text-sm text-gray-500">{activity.action}</p>
        </div>
        <div className="ml-auto text-sm text-gray-500">
          {activity.time}
        </div>
      </div>
    </div>
  );
}

// Component for approval items
function ApprovalItem({ approval, onApprove, onReject }) {
  return (
    <div className="px-6 py-4">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
            {approval.initials && (
              <span className="text-gray-600 font-medium">{approval.initials}</span>
            )}
          </div>
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-medium text-gray-900">{approval.name}</p>
          <p className="text-sm text-gray-500">{approval.type}</p>
        </div>
        <div className="ml-4 flex space-x-2">
          <button
            onClick={onApprove}
            className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
          >
            Approve
          </button>
          <button
            onClick={onReject}
            className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}

// Component for revenue chart (simplified)
function RevenueChart({ data }) {
  // In a real implementation, you would use a charting library like Chart.js or D3.js
  return (
    <div className="h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <div className="text-center p-6">
        <p className="text-gray-500">Revenue chart visualization</p>
        <p className="text-sm text-gray-400 mt-2">
          {data.length > 0 
            ? `Showing ${data.length} months of data` 
            : 'No data available'}
        </p>
      </div>
    </div>
  );
}

// Placeholder components for other tabs
function UserManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">User Management Content</div>;
}

function CustomerManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Customer Management Content</div>;
}

function VendorManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Vendor Management Content</div>;
}

function EventManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Event Management Content</div>;
}

function BookingManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Booking Management Content</div>;
}

function PaymentManagement() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Payment Management Content</div>;
}

function AnalyticsDashboard() {
  return <div className="bg-white shadow-sm rounded-xl p-6">Analytics Dashboard Content</div>;
}

function SystemSettings() {
  return <div className="bg-white shadow-sm rounded-xl p-6">System Settings Content</div>;
}