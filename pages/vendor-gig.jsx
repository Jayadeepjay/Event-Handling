import { useState, useEffect } from 'react';
import Link from 'next/link';

const vendorNavItems = [
  {
    name: 'Overview',
    href: '/vendor-dashboard',
    icon: () => <span className="w-5 h-5 mr-3">📊</span>,
    current: false,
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
    current: true,
  },
];

export default function VendorGigCreation() {
  const [formData, setFormData] = useState({
    companyName: '',
    description: '',
    category: 'venue',
    address: '',
    workingStaff: 0,
    portfolio: [],
    pricing: {
      basic: 0,
      standard: 0,
      premium: 0
    },
    availability: []
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [adminMessage, setAdminMessage] = useState(null);

  useEffect(() => {
    let interval;
    if (success) {
      // Poll for admin approval message every 5 seconds
      interval = setInterval(async () => {
        const res = await fetch(`/api/gigs?vendorId=${VENDOR_ID}`);
        const data = await res.json();
        if (data.message) {
          setAdminMessage(data.message);
          clearInterval(interval);
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [success]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      portfolio: [...prev.portfolio, ...files]
    }));
  };

  const handleAvailabilityChange = (day, checked) => {
    setFormData(prev => {
      if (checked) {
        return { ...prev, availability: [...prev.availability, day] };
      } else {
        return { ...prev, availability: prev.availability.filter(d => d !== day) };
      }
    });
  };

  const VENDOR_ID = 'VD-001'; // Simulated vendor id

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const details = {
        description: formData.description,
        address: formData.address,
        staff: Number(formData.workingStaff),
        portfolio: formData.portfolio.map(f => typeof f === 'string' ? f : f.name),
        pricing: {
          basic: Number(formData.pricing.basic),
          standard: Number(formData.pricing.standard),
          premium: Number(formData.pricing.premium)
        },
        availability: formData.availability.map(String)
      };
      const gigPayload = {
        companyName: formData.companyName,
        category: formData.category,
        vendor: { id: VENDOR_ID, name: 'John Smith', email: 'john@grandvenue.com' },
        details
      };
      const res = await fetch('/api/gigs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gigPayload)
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        const err = await res.text();
        alert('Failed to submit gig: ' + err);
      }
    } catch (error) {
      alert('Submission error: ' + error.message);
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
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
            <div className="bg-white rounded-xl shadow-sm p-6">
              {success ? (
                <div className="max-w-2xl mx-auto text-center">
                  <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-6">
                    <h3 className="text-xl font-bold mb-2">Gig Submitted Successfully!</h3>
                    <p>Your gig is under review by our admin team. You'll be notified once approved.</p>
                  </div>
                  {adminMessage && (
                    <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6">
                      <h4 className="font-bold mb-1">Admin Notification</h4>
                      <p>{adminMessage}</p>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href="/vendor-dashboard" legacyBehavior>
                      <a className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold">Back to Dashboard</a>
                    </Link>
                    <button 
                      onClick={() => { setSuccess(false); setAdminMessage(null); }}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold"
                    >
                      Create Another Gig
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                  {/* Company Information */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center">
                      <span className="h-5 w-5 mr-2 text-gray-900">👤</span>
                      Company Information
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name*</label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description*</label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          rows="4"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category*</label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          required
                        >
                          <option value="venue">Venue</option>
                          <option value="catering">Catering</option>
                          <option value="photography">Photography</option>
                          <option value="decoration">Decoration</option>
                          <option value="entertainment">Entertainment</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  {/* Location Details */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center">
                      <span className="h-5 w-5 mr-2 text-gray-900">📍</span>
                      Location Details
                    </h2>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Address*</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                        rows="2"
                        required
                      />
                    </div>
                  </div>
                  {/* Staff & Capacity */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center">
                      <span className="h-5 w-5 mr-2 text-gray-900">👥</span>
                      Staff & Capacity
                    </h2>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Number of Working Staff*</label>
                      <input
                        type="number"
                        name="workingStaff"
                        value={formData.workingStaff}
                        onChange={handleChange}
                        className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                  {/* Portfolio */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center">
                      <span className="h-5 w-5 mr-2 text-gray-900">🖼️</span>
                      Portfolio
                    </h2>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <span className="h-12 w-12 mx-auto text-gray-400">📤</span>
                      <p className="mt-2 text-sm text-gray-500">Upload photos of your previous work</p>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="portfolio-upload"
                      />
                      <label
                        htmlFor="portfolio-upload"
                        className="mt-4 inline-block bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg cursor-pointer text-base text-gray-700"
                      >
                        Select Files
                      </label>
                      {formData.portfolio.length > 0 && (
                        <p className="mt-2 text-sm text-gray-500">
                          {formData.portfolio.length} files selected
                        </p>
                      )}
                    </div>
                  </div>
                  {/* Pricing */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Pricing Packages</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border rounded-lg p-4">
                        <h3 className="font-medium mb-2">Basic Package</h3>
                        <input
                          type="number"
                          placeholder="Price"
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          value={formData.pricing.basic}
                          onChange={(e) => handleNestedChange('pricing', 'basic', e.target.value)}
                          min="0"
                        />
                      </div>
                      <div className="border rounded-lg p-4">
                        <h3 className="font-medium mb-2">Standard Package</h3>
                        <input
                          type="number"
                          placeholder="Price"
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          value={formData.pricing.standard}
                          onChange={(e) => handleNestedChange('pricing', 'standard', e.target.value)}
                          min="0"
                        />
                      </div>
                      <div className="border rounded-lg p-4">
                        <h3 className="font-medium mb-2">Premium Package</h3>
                        <input
                          type="number"
                          placeholder="Price"
                          className="w-full p-2 border rounded-lg text-base text-gray-700 placeholder-gray-400"
                          value={formData.pricing.premium}
                          onChange={(e) => handleNestedChange('pricing', 'premium', e.target.value)}
                          min="0"
                        />
                      </div>
                    </div>
                  </div>
                  {/* Availability */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center">
                      <span className="h-5 w-5 mr-2 text-gray-900">📅</span>
                      Availability
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                        <label key={day} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.availability.includes(day)}
                            onChange={(e) => handleAvailabilityChange(day, e.target.checked)}
                            className="rounded text-purple-600"
                          />
                          <span>{day}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  {/* Submission */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium uppercase tracking-wide disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Gig'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}