import { ParallaxProvider, ParallaxBanner } from 'react-scroll-parallax';
import { TypeAnimation } from 'react-type-animation';
import { useRouter } from 'next/router';
import Link from 'next/link';

function ServiceCard({ service }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
      <p>{service.description}</p>
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const services = [
    { id: 1, name: "Service 1", description: "Description for service 1" },
    { id: 2, name: "Service 2", description: "Description for service 2" },
    { id: 3, name: "Service 3", description: "Description for service 3" },
    // Add more services as needed
  ];

  return (
    <ParallaxProvider>
      {/* Test Button for click functionality */}
      
      <div className="bg-gradient-to-b from-gray-900 to-purple-900 text-white relative min-h-screen">
        {/* Login button at top right */}
        <Link href="/login" passHref>
          <button
            className="absolute top-8 right-8 border-2 border-white text-white bg-transparent px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 hover:bg-white/10 shadow-lg shadow-purple-500/30 z-50"
            style={{ borderRadius: 0 }}
          >
            Login
          </button>
        </Link>
        {/* Animated hero section */}
        <ParallaxBanner
          layers={[
            { image: '/space-bg.jpg', speed: -20 },
            { children: <div className="absolute inset-0 bg-purple-900/40 z-10" /> }
          ]}
          className="h-screen flex items-center justify-center relative"
        >
          <div className="container mx-auto px-6 text-center relative z-20">
            <TypeAnimation
              sequence={[
                'Redefining Event Experiences',
                1000,
                'AI-Powered Event Planning',
                1000,
                'Seamless Vendor Coordination',
                1000
              ]}
              wrapper="h1"
              speed={50}
              className="text-5xl md:text-7xl font-bold mb-6"
              repeat={Infinity}
            />
            
            <div className="flex flex-col md:flex-row justify-center gap-4 mt-8">
              <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-purple-500/30 z-50">
                Book Now
              </button>
              <Link href="/event-customize" passHref>
                <button className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 z-50">
                  Customize Event
                </button>
              </Link>
            </div>
          </div>
        </ParallaxBanner>

        {/* Services grid with 3D hover effects */}
        <div className="container mx-auto py-20 px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Our Premium Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </ParallaxProvider>
  );
}