import React, { useState } from 'react';

// Emoji icon components to replace heroicons
function CurrencyDollarIcon(props) { return <span {...props}>💵</span>; }
function ArrowTrendingUpIcon(props) { return <span {...props}>📈</span>; }
function ClockIcon(props) { return <span {...props}>⏰</span>; }
function CheckCircleIcon(props) { return <span {...props}>✅</span>; }
function XMarkIcon(props) { return <span {...props}>❌</span>; }

const vendorNavItems = [
  {
    name: 'Overview',
    href: '/vendor-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">📊</span>,
    current: false,
  },
  {
    name: 'Bookings',
    href: '/booking-vendor',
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
    current: true,
  },
  {
    name: 'Business Console',
    href: '/vendor-crm',
    icon: () => <span className="w-5 h-5 mr-3">💼</span>,
    current: false,
  },
];

export default function VendorEarnings() {
  // Sample data (replace with API calls)
  const [timeRange, setTimeRange] = useState('monthly');
  const [selectedTab, setSelectedTab] = useState('overview');

  const earningsData = {
    totalEarnings: 12500,
    pendingPayouts: 3200,
    netEarnings: 9300,
    transactions: [
      { id: 1, event: "Wedding - Johnson", date: "2023-11-15", amount: 2500, status: "paid", type: "booking" },
      { id: 2, event: "Corporate Gala", date: "2023-11-10", amount: 5000, status: "paid", type: "booking" },
      { id: 3, event: "Birthday Party", date: "2023-11-05", amount: 1200, status: "pending", type: "booking" },
      { id: 4, event: "Conference", date: "2023-10-28", amount: 3800, status: "paid", type: "booking" },
    ],
    payouts: [
      { id: 1, date: "2023-11-01", amount: 4200, method: "Bank Transfer", status: "completed" },
      { id: 2, date: "2023-10-01", amount: 3800, method: "PayPal", status: "completed" },
    ],
    earningsTrend: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      data: [3000, 4500, 2200, 5800, 4100, 6200, 7300, 5400, 8900, 10200, 12500],
    },
  };

  // Filter transactions by status
  const paidTransactions = earningsData.transactions.filter(t => t.status === 'paid');
  const pendingTransactions = earningsData.transactions.filter(t => t.status === 'pending');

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
                      <a
                        href={item.href}
                        className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                          item.current
                            ? 'bg-blue-50 text-blue-600'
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

          {/* Main content: Earnings Dashboard */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <CurrencyDollarIcon className="h-8 w-8 mr-2 text-purple-600" />
                Earnings Dashboard
              </h1>
              <div className="flex space-x-2">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center">
                  <XMarkIcon className="h-4 w-4 mr-2" />
                  Export Report
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Total Earnings</h3>
                <p className="text-3xl font-bold">${earningsData.totalEarnings.toLocaleString()}</p>
                <p className="text-sm text-green-500 flex items-center mt-2">
                  <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                  12% from last month
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Pending Payouts</h3>
                <p className="text-3xl font-bold">${earningsData.pendingPayouts.toLocaleString()}</p>
                <p className="text-sm text-yellow-500 flex items-center mt-2">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  Next payout: Nov 30
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Net Earnings</h3>
                <p className="text-3xl font-bold">${earningsData.netEarnings.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-2">After fees & deductions</p>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                {[
                  { id: 'overview', name: 'Overview', icon: CurrencyDollarIcon },
                  { id: 'transactions', name: 'Transactions', icon: XMarkIcon },
                  { id: 'payouts', name: 'Payouts', icon: CheckCircleIcon },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      selectedTab === tab.id
                        ? 'border-purple-500 text-purple-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="h-5 w-5 mr-2" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              {selectedTab === 'overview' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Earnings Trend ({timeRange})</h3>
                  <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center mb-6">
                    {/* Replace with actual chart (Chart.js, D3, etc.) */}
                    <p className="text-gray-400">Revenue growth chart visualization</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
                      <div className="space-y-4">
                        {earningsData.transactions.slice(0, 3).map((txn) => (
                          <div key={txn.id} className="flex justify-between items-center p-3 border-b border-gray-100">
                            <div>
                              <p className="font-medium">{txn.event}</p>
                              <p className="text-sm text-gray-500 flex items-center">
                                {/* CalendarIcon - replaced with 📅 */}
                                <span>📅</span>
                                {txn.date}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">${txn.amount.toLocaleString()}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                txn.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {txn.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Upcoming Payout</h3>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <p className="font-medium">Estimated Payout</p>
                          <p className="font-bold">${earningsData.pendingPayouts.toLocaleString()}</p>
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-600">
                          <p>Processing date:</p>
                          <p>Nov 30, 2023</p>
                        </div>
                        <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-medium">
                          Request Early Payout
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {selectedTab === 'transactions' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Transaction History</h3>
                    <div className="flex space-x-2">
                      <button className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                        {/* FunnelIcon - replaced with 🔍 */}
                        <span>🔍</span>
                        Filter
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Event
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Invoice
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {earningsData.transactions.map((txn) => (
                          <tr key={txn.id}>
                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                              {txn.event}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                              {txn.date}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap font-bold">
                              ${txn.amount.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                txn.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {txn.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                                Download
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {selectedTab === 'payouts' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Payout History</h3>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      Change Payout Method
                    </button>
                  </div>
                  <div className="space-y-4">
                    {earningsData.payouts.map((payout) => (
                      <div key={payout.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Payout #{payout.id}</p>
                            <p className="text-sm text-gray-500">{payout.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${payout.amount.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{payout.method}</p>
                          </div>
                        </div>
                        <div className="mt-2 flex justify-between items-center text-sm">
                          <span className={`px-2 py-1 rounded-full ${
                            payout.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {payout.status}
                          </span>
                          <button className="text-purple-600 hover:text-purple-800 font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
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