import { useState, useEffect } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  CalendarIcon,
  MapPinIcon,
  StarIcon,
  UserGroupIcon,
  ClockIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

export default function EventsPage() {
  // Sample event data (replace with API fetch)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Luxury Wedding Reception",
      category: "Wedding",
      date: "2023-12-15",
      time: "6:00 PM",
      location: "Grand Ballroom, New York",
      price: 5000,
      rating: 4.8,
      availableSpots: 12,
      description: "An elegant wedding reception with premium catering, floral arrangements, and live music.",
      image: "/wedding-event.jpg",
    },
    {
      id: 2,
      title: "Corporate Networking Gala",
      category: "Corporate",
      date: "2024-01-20",
      time: "7:30 PM",
      location: "Convention Center, Chicago",
      price: 3500,
      rating: 4.5,
      availableSpots: 25,
      description: "A professional networking event with keynote speakers and gourmet dining.",
      image: "/corporate-event.jpg",
    },
    {
      id: 3,
      title: "Birthday Bash Extravaganza",
      category: "Birthday",
      date: "2023-11-30",
      time: "5:00 PM",
      location: "Private Villa, Miami",
      price: 2500,
      rating: 4.9,
      availableSpots: 8,
      description: "A fun-filled birthday party with DJ, photo booth, and custom decorations.",
      image: "/birthday-event.jpg",
    },
  ]);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    date: '',
    priceRange: [0, 10000],
    searchQuery: '',
  });

  // Filter events based on user selection
  const filteredEvents = events.filter(event => {
    if (filters.category !== 'all' && event.category !== filters.category) return false;
    if (filters.date && event.date !== filters.date) return false;
    if (event.price < filters.priceRange[0] || event.price > filters.priceRange[1]) return false;
    if (filters.searchQuery && !event.title.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleBooking = (eventId) => {
    // In a real app, this would redirect to a booking page or open a modal
    alert(`Booking event: ${events.find(e => e.id === eventId)?.title}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      {/* Header & Search */}
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Discover Events</h1>
        
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              className="pl-10 pr-4 py-2 w-full border rounded-lg"
              value={filters.searchQuery}
              onChange={(e) => setFilters({...filters, searchQuery: e.target.value})}
            />
          </div>
          
          <button className="flex items-center justify-center bg-white border rounded-lg px-4 py-2">
            <FunnelIcon className="h-5 w-5 mr-2" />
            Filters
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-6 pb-2">
          {['all', 'Wedding', 'Corporate', 'Birthday', 'Concert', 'Conference'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilters({...filters, category: cat})}
              className={`whitespace-nowrap px-4 py-2 rounded-lg ${
                filters.category === cat 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-white border border-gray-200'
              }`}
            >
              {cat === 'all' ? 'All Events' : cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <div 
                key={event.id} 
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <div className="h-48 bg-gray-200 relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-lg text-sm font-medium">
                    ${event.price.toLocaleString()}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                  <div className="flex items-center text-gray-600 text-sm mb-2">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    {new Date(event.date).toLocaleDateString()} • {event.time}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    {event.location}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <StarIcon className="h-5 w-5 text-yellow-400 mr-1" />
                      <span className="font-medium">{event.rating}</span>
                      <span className="text-gray-500 ml-1">({event.availableSpots} spots left)</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBooking(event.id);
                      }}
                      className="text-purple-600 hover:text-purple-800 font-medium flex items-center"
                    >
                      Book Now <ArrowRightIcon className="h-4 w-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p className="text-gray-500">No events match your filters.</p>
              <button 
                onClick={() => setFilters({...filters, category: 'all', searchQuery: ''})}
                className="mt-4 text-purple-600 hover:text-purple-800 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <div className="h-64 bg-gray-200">
                <img 
                  src={selectedEvent.image} 
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-white/80 p-2 rounded-full"
              >
                <XCircleIcon className="h-6 w-6 text-gray-700" />
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{selectedEvent.title}</h2>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center text-gray-700">
                  <CalendarIcon className="h-5 w-5 mr-2 text-purple-600" />
                  {new Date(selectedEvent.date).toLocaleDateString()} • {selectedEvent.time}
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPinIcon className="h-5 w-5 mr-2 text-purple-600" />
                  {selectedEvent.location}
                </div>
                <div className="flex items-center text-gray-700">
                  <UserGroupIcon className="h-5 w-5 mr-2 text-purple-600" />
                  {selectedEvent.availableSpots} spots available
                </div>
                <div className="flex items-center text-gray-700">
                  <StarIcon className="h-5 w-5 mr-2 text-yellow-400" />
                  {selectedEvent.rating} rating
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">About This Event</h3>
                <p className="text-gray-700">{selectedEvent.description}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-lg mb-3">Pricing</h3>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-purple-600">
                    ${selectedEvent.price.toLocaleString()}
                  </span>
                  <button 
                    onClick={() => handleBooking(selectedEvent.id)}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
                  >
                    Book Now
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-2">Event Highlights</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Premium venue with elegant decor</li>
                  <li>Professional event coordination</li>
                  <li>Catering options available</li>
                  <li>Customizable packages</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}