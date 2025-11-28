import { useState, useEffect } from 'react';

// Emoji icon components to replace heroicons
function FilterIcon(props) { return <span {...props}>🔍</span>; }
function SortAscendingIcon(props) { return <span {...props}>⬆️</span>; }
function CalendarIcon(props) { return <span {...props}>📅</span>; }
function PlusIcon(props) { return <span {...props}>➕</span>; }
function TrashIcon(props) { return <span {...props}>🗑️</span>; }
function PencilIcon(props) { return <span {...props}>✏️</span>; }

const vendorCRMTabs = [
  { id: 'leads', name: 'Leads' },
  { id: 'bookings', name: 'Bookings' },
  { id: 'calendar', name: 'Calendar' },
  { id: 'earnings', name: 'Earnings' },
  { id: 'inventory', name: 'Inventory' },
];

export default function VendorCRM() {
  const [activeTab, setActiveTab] = useState('leads');
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  
  // Sample leads data
  const sampleLeads = [
    {
      id: 1,
      name: 'Alex Johnson',
      eventType: 'Wedding',
      date: '2023-11-15',
      status: 'New',
      budget: 2500,
      lastContact: '2 days ago',
      notes: 'Interested in full package'
    },
    {
      id: 2,
      name: 'Sarah Williams',
      eventType: 'Corporate',
      date: '2023-12-05',
      status: 'Contacted',
      budget: 5000,
      lastContact: '1 week ago',
      notes: 'Waiting for confirmation'
    },
    {
      id: 3,
      name: 'Michael Chen',
      eventType: 'Birthday',
      date: '2023-10-28',
      status: 'Confirmed',
      budget: 1200,
      lastContact: '3 days ago',
      notes: 'Deposit received'
    },
  ];

  // Fetch leads data
  useEffect(() => {
    const fetchLeads = async () => {
      // In a real app, you would fetch from your API
      // const response = await fetch('/api/vendor/leads');
      // const data = await response.json();
      // setLeads(data.leads);
      
      // Using sample data for demonstration
      setLeads(sampleLeads);
    };
    
    fetchLeads();
  }, []);

  const handleLeadAction = (leadId, action) => {
    // Update lead status based on action
    setLeads(leads.map(lead => 
      lead.id === leadId 
        ? { ...lead, status: action === 'accept' ? 'Confirmed' : 'Rejected' } 
        : lead
    ));
    setSelectedLead(null);
  };

  const handleNewLeadSubmit = (newLead) => {
    setLeads([...leads, {
      id: leads.length + 1,
      ...newLead,
      status: 'New',
      lastContact: 'Just now'
    }]);
    setIsLeadModalOpen(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Business Management</h2>
                <button 
                  onClick={() => setIsLeadModalOpen(true)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-lg flex items-center"
                >
                  <PlusIcon className="w-4 h-4 mr-2" />
                  New Lead
                </button>
              </div>
              
              {/* Tab navigation */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex">
                  {vendorCRMTabs.map((tab) => (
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
                </nav>
              </div>
              
              {/* Tab content */}
              {activeTab === 'leads' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Lead Management</h3>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 rounded-lg hover:bg-gray-100">
                        <FilterIcon className="w-5 h-5 text-gray-500" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100">
                        <SortAscendingIcon className="w-5 h-5 text-gray-500" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Event Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Budget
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
                        {leads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                                  {lead.name.charAt(0)}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                                  <div className="text-sm text-gray-500">Last contact: {lead.lastContact}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{lead.eventType}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                <div className="flex items-center">
                                  <CalendarIcon className="h-4 w-4 mr-1 text-gray-400" />
                                  {lead.date}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                <div className="flex items-center">
                                  <span className="h-4 w-4 mr-1 text-gray-400">💰</span>
                                  {lead.budget.toLocaleString()}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                lead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                                lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800' :
                                lead.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {lead.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center space-x-2">
                                <button 
                                  onClick={() => setSelectedLead(lead)}
                                  className="text-purple-600 hover:text-purple-900"
                                >
                                  View
                                </button>
                                <button className="text-gray-400 hover:text-gray-600">
                                  <span className="h-5 w-5">⚙️</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className="p-6 text-center text-gray-500">
                  Bookings management content would go here
                </div>
              )}

              {activeTab === 'calendar' && (
                <div className="p-6 text-center text-gray-500">
                  Calendar integration would go here
                </div>
              )}

              {activeTab === 'earnings' && (
                <div className="p-6 text-center text-gray-500">
                  Earnings reports would go here
                </div>
              )}

              {activeTab === 'inventory' && (
                <div className="p-6 text-center text-gray-500">
                  Inventory management would go here
                </div>
              )}
            </div>
          </div>
          
          {/* Sidebar/Detail view */}
          <div className="lg:w-1/3">
            {selectedLead ? (
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedLead.name}</h3>
                    <p className="text-sm text-gray-500">{selectedLead.eventType} Event</p>
                  </div>
                  <button 
                    onClick={() => setSelectedLead(null)}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <span className="h-5 w-5">✖️</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Event Date</h4>
                    <p className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-2 text-gray-400" />
                      {selectedLead.date}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Budget</h4>
                    <p className="flex items-center">
                      <span className="h-4 w-4 mr-2 text-gray-400">💰</span>
                      ${selectedLead.budget.toLocaleString()}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Status</h4>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      selectedLead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                      selectedLead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800' :
                      selectedLead.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {selectedLead.status}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Notes</h4>
                    <p className="text-sm text-gray-700">{selectedLead.notes}</p>
                  </div>
                  
                  <div className="pt-4 mt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Actions</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handleLeadAction(selectedLead.id, 'accept')}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                      >
                        <span className="h-4 w-4 mr-2">✅</span>
                        Accept
                      </button>
                      <button
                        onClick={() => handleLeadAction(selectedLead.id, 'reject')}
                        className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                      >
                        <span className="h-4 w-4 mr-2">❌</span>
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-blue-800">New Leads</p>
                      <p className="text-2xl font-bold text-blue-900">
                        {leads.filter(l => l.status === 'New').length}
                      </p>
                    </div>
                    <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                      <span className="h-6 w-6">⏰</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-purple-800">Confirmed Bookings</p>
                      <p className="text-2xl font-bold text-purple-900">
                        {leads.filter(l => l.status === 'Confirmed').length}
                      </p>
                    </div>
                    <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                      <span className="h-6 w-6">✅</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Pending Actions</p>
                      <p className="text-2xl font-bold text-yellow-900">
                        {leads.filter(l => l.status === 'Contacted').length}
                      </p>
                    </div>
                    <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                      <span className="h-6 w-6">💬</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Lead Modal */}
      {isLeadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Add New Lead</h3>
                <button 
                  onClick={() => setIsLeadModalOpen(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <span className="h-5 w-5">✖️</span>
                </button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleNewLeadSubmit({
                  name: formData.get('name'),
                  eventType: formData.get('eventType'),
                  date: formData.get('date'),
                  budget: Number(formData.get('budget')),
                  notes: formData.get('notes')
                });
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Client Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Type
                    </label>
                    <select
                      name="eventType"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="">Select</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Corporate">Corporate</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Date
                    </label>
                    <input
                      name="date"
                      type="date"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Budget ($)
                    </label>
                    <input
                      name="budget"
                      type="number"
                      min="0"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      rows="3"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    ></textarea>
                  </div>
                  
                  <div className="pt-4 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-600 rounded-lg text-sm font-medium text-white hover:bg-purple-700"
                    >
                      Save Lead
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}