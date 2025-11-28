import React, { useState } from 'react';

// Emoji icon components to replace heroicons
function ClipboardListIcon(props) { return <span {...props}>📋</span>; }
function PlusIcon(props) { return <span {...props}>➕</span>; }
function PencilIcon(props) { return <span {...props}>✏️</span>; }
function TrashIcon(props) { return <span {...props}>🗑️</span>; }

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
    current: true,
  },
  {
    name: 'Earnings',
    href: '/vendor-dashboard?tab=earnings',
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

export default function InventoryPage() {
  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: "Chiavari Chairs",
      category: "Furniture",
      quantity: 120,
      available: 85,
      condition: "Excellent",
      status: "available",
      lastMaintenance: "2023-10-15"
    },
    {
      id: 2,
      name: "10ft Round Tables",
      category: "Furniture",
      quantity: 30,
      available: 12,
      condition: "Good",
      status: "available",
      lastMaintenance: "2023-09-20"
    },
    {
      id: 3,
      name: "PA System",
      category: "Audio",
      quantity: 5,
      available: 2,
      condition: "Needs Checkup",
      status: "maintenance",
      lastMaintenance: "2023-07-10"
    }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const filteredInventory = inventory.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'low') return (item.available / item.quantity) < 0.3;
    if (activeTab === 'out') return item.available === 0;
    if (activeTab === 'maintenance') return item.status === 'maintenance';
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newItem = {
      name: formData.get('name'),
      category: formData.get('category'),
      quantity: Number(formData.get('quantity')),
      available: Number(formData.get('available')),
      condition: formData.get('condition'),
      status: formData.get('status'),
      lastMaintenance: formData.get('lastMaintenance')
    };

    if (currentItem) {
      // Update existing item
      setInventory(inventory.map(item => 
        item.id === currentItem.id ? { ...item, ...newItem } : item
      ));
    } else {
      // Add new item
      setInventory([...inventory, { id: Date.now(), ...newItem }]);
    }
    setIsModalOpen(false);
    setCurrentItem(null);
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

          {/* Main content: Inventory Management */}
          <div className="flex-1">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <ClipboardListIcon className="h-6 w-6 mr-2 text-purple-600" />
                  Inventory Management
                </h2>
                <button
                  onClick={() => {
                    setCurrentItem(null);
                    setIsModalOpen(true);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg flex items-center"
                >
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Add Item
                </button>
              </div>

              {/* Inventory tabs */}
              <div className="flex border-b border-gray-200 mb-6">
                {[
                  { id: 'all', name: 'All Items' },
                  { id: 'low', name: 'Low Stock' },
                  { id: 'out', name: 'Out of Stock' },
                  { id: 'maintenance', name: 'Maintenance' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-4 text-center border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-purple-500 text-purple-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>

              {/* Inventory table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Item Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Available
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Condition
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredInventory.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                          {item.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                          {item.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                          {item.quantity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            item.available === 0 ? 'bg-red-100 text-red-800' :
                            (item.available / item.quantity) < 0.3 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {item.available}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                          {item.condition}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            item.status === 'available' ? 'bg-green-100 text-green-800' :
                            item.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                setCurrentItem(item);
                                setIsModalOpen(true);
                              }}
                              className="text-purple-600 hover:text-purple-900"
                            >
                              <PencilIcon className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Delete ${item.name}?`)) {
                                  setInventory(inventory.filter(i => i.id !== item.id));
                                }
                              }}
                              className="text-red-600 hover:text-red-900"
                            >
                              <TrashIcon className="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Inventory Modal */}
              {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">
                          {currentItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
                        </h3>
                        <button 
                          onClick={() => setIsModalOpen(false)}
                          className="text-gray-400 hover:text-gray-500"
                        >
                          ×
                        </button>
                      </div>
                      <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Item Name
                            </label>
                            <input
                              name="name"
                              type="text"
                              defaultValue={currentItem?.name || ''}
                              required
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Category
                            </label>
                            <select
                              name="category"
                              defaultValue={currentItem?.category || ''}
                              required
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                            >
                              <option value="">Select Category</option>
                              <option value="Furniture">Furniture</option>
                              <option value="Audio">Audio Equipment</option>
                              <option value="Lighting">Lighting</option>
                              <option value="Decor">Decorations</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Total Quantity
                              </label>
                              <input
                                name="quantity"
                                type="number"
                                min="0"
                                defaultValue={currentItem?.quantity || 0}
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Available Now
                              </label>
                              <input
                                name="available"
                                type="number"
                                min="0"
                                defaultValue={currentItem?.available || 0}
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Condition
                            </label>
                            <select
                              name="condition"
                              defaultValue={currentItem?.condition || 'Good'}
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                            >
                              <option value="Excellent">Excellent</option>
                              <option value="Good">Good</option>
                              <option value="Needs Checkup">Needs Checkup</option>
                              <option value="Needs Repair">Needs Repair</option>
                              <option value="For Replacement">For Replacement</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Status
                            </label>
                            <select
                              name="status"
                              defaultValue={currentItem?.status || 'available'}
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                            >
                              <option value="available">Available</option>
                              <option value="maintenance">Under Maintenance</option>
                              <option value="unavailable">Unavailable</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Last Maintenance Date
                            </label>
                            <input
                              name="lastMaintenance"
                              type="date"
                              defaultValue={currentItem?.lastMaintenance || ''}
                              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          <div className="pt-4 flex justify-end space-x-3">
                            <button
                              type="button"
                              onClick={() => setIsModalOpen(false)}
                              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-2 bg-purple-600 rounded-lg text-sm font-medium text-white hover:bg-purple-700"
                            >
                              {currentItem ? 'Update Item' : 'Add Item'}
                            </button>
                          </div>
                        </div>
                      </form>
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