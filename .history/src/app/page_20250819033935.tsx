 "use client";

import { useState } from "react";
import { FaCalendarAlt, FaSearch, FaUsers, FaLightbulb, FaGlobe } from "react-icons/fa";
import Marquee from "react-fast-marquee";
import Link from "next/link";

// Event Card Component
const EventCard = ({
  title,
  date,
  location,
  image,
  link,
}: {
  title: string;
  date: string;
  location: string;
  image: string;
  link: string;
}) => (
  <Link href={link} passHref>
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 hover:scale-105 w-80 flex-shrink-0 mr-6 overflow-hidden cursor-pointer">
      <div className="relative h-44">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>
      <div className="p-4">
        <h3 className="text-[#4BBC88] text-xl font-bold">{title}</h3>
        <p className="text-gray-600 text-sm mt-2 flex items-center gap-1">
          <FaCalendarAlt /> {date}
        </p>
        <p className="text-gray-600 text-sm flex items-center gap-1">📍 {location}</p>
        <button className="mt-4 w-full bg-[#4BBC88] hover:bg-[#38a26a] text-white font-medium py-2 rounded-xl transition">
          View More
        </button>
      </div>
    </div>
  </Link>
);

// University Card Component
const UniversityCard = ({ name, logo }: { name: string; logo: string }) => (
  <div className="flex flex-col items-center justify-center flex-shrink-0 w-36 p-4 rounded-2xl bg-white shadow-md hover:shadow-lg cursor-pointer transition transform hover:-translate-y-1">
    <img src={logo} alt={name} className="w-16 h-16 object-contain mb-2" />
    <p className="text-[#4BBC88] font-semibold text-center text-sm">{name}</p>
  </div>
);

// Why Choose Us Card
const FeatureCard = ({ icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 text-center flex flex-col items-center gap-4">
    <div className="text-[#4BBC88] text-4xl">{icon}</div>
    <h3 className="text-xl font-bold text-[#4BBC88]">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

export default function Home() {
  const [search, setSearch] = useState("");

  // Upcoming events data
  const events = [
    { title: "Tech Expo 2025", date: "Aug 25, 2025", location: "AAU", image: "/events/tech-expo.jpg", link: "/events/tech-expo" },
    { title: "Career Fair", date: "Sep 1, 2025", location: "Mekelle University", image: "/events/career-fair.jpg", link: "/events/career-fair" },
    { title: "Startup Workshop", date: "Sep 10, 2025", location: "Jimma University", image: "/events/startup.jpg", link: "/events/startup" },
    { title: "AI & Robotics Summit", date: "Sep 20, 2025", location: "Hawassa University", image: "/events/ai.jpg", link: "/events/ai" },
    { title: "Health Innovation Forum", date: "Oct 2, 2025", location: "Bahir Dar University", image: "/events/health.jpg", link: "/events/health" },
    { title: "Cultural Festival", date: "Oct 12, 2025", location: "Gondar University", image: "/events/culture.jpg", link: "/events/culture" },
    { title: "Entrepreneurship Bootcamp", date: "Oct 25, 2025", location: "Adama University", image: "/events/entrepreneurship.jpg", link: "/events/entrepreneurship" },
    { title: "Sustainability Week", date: "Nov 5, 2025", location: "Arba Minch University", image: "/events/sustainability.jpg", link: "/events/sustainability" },
    { title: "Software Hackathon", date: "Nov 18, 2025", location: "Dire Dawa University", image: "/events/hackathon.jpg", link: "/events/hackathon" },
    { title: "Innovation Awards", date: "Dec 1, 2025", location: "Wollo University", image: "/events/awards.jpg", link: "/events/awards" },
  ];

  // Universities data
  const universities = [
    { name: "Addis Ababa University", logo: "/logos/aau.png" },
    { name: "Mekelle University", logo: "/logos/mekelle.png" },
    { name: "Hawassa University", logo: "/logos/hawassa.png" },
    { name: "Bahir Dar University", logo: "/logos/bdu.png" },
    { name: "Jimma University", logo: "/logos/jimma.png" },
    { name: "Arba Minch University", logo: "/logos/amb.png" },
    { name: "Gondar University", logo: "/logos/gondar.png" },
    { name: "Debre Markos University", logo: "/logos/dmu.png" },
    { name: "Adama Science & Tech University", logo: "/logos/adama.png" },
    { name: "Bule Hora University", logo: "/logos/bulehora.png" },
    { name: "Haramaya University", logo: "/logos/haramaya.png" },
    { name: "Dire Dawa University", logo: "/logos/ddu.png" },
    { name: "Wollo University", logo: "/logos/wollo.png" },
    { name: "Dilla University", logo: "/logos/dilla.png" },
  ];

  return (
    <main className="bg-white text-[#4BBC88]">
      {/* Hero Section */}
      <section className="relative py-32 px-6 text-center md:text-left bg-white">
        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Left Text */}
          <div className="flex-1 space-y-6 text-[#4BBC88]">
            <h1 className="text-3xl md:text-5xl font-extrabold leading-snug">
              Explore Campus Events & Trainings Across Ethiopia
            </h1>

            {/* Search with Icon */}
            <div className="flex items-center bg-white rounded-full overflow-hidden w-full md:w-3/4 shadow-lg border border-gray-200">
              <FaSearch className="text-gray-500 ml-4" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events, trainings, universities..."
                className="flex-1 px-4 py-3 text-gray-700 outline-none"
              />
              <button className="bg-[#4BBC88] hover:bg-[#38a26a] px-6 py-3 text-white font-semibold rounded-full transition">
                Search
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 mt-6">
              <button className="bg-[#4BBC88] hover:bg-[#38a26a] text-white font-bold px-8 py-3 rounded-full shadow-lg transition">
                Discover Events
              </button>
              <button className="bg-white text-[#4BBC88] hover:bg-gray-100 font-bold px-8 py-3 rounded-full shadow-lg transition">
                Join Community
              </button>
            </div>
          </div>

          {/* Right Side Visual */}
          <div className="flex-1 hidden md:flex items-center justify-center">
            <img
              src="/hero/hero-image.jpg" // <-- replace with your image path
              alt="Campus Events"
              className="w-96 h-96 rounded-3xl object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-[#f9f9f9]">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#4BBC88]">Why Choose Us?</h2>
          <p className="text-gray-600 mt-4 text-lg">We bring the best campus events and trainings across Ethiopia to you.</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<FaUsers />}
            title="Vast Network"
            description="Connect with thousands of students, professionals, and innovators across the country."
          />
          <FeatureCard
            icon={<FaLightbulb />}
            title="Innovative Events"
            description="Attend workshops, hackathons, and expos designed to inspire creativity and learning."
          />
          <FeatureCard
            icon={<FaGlobe />}
            title="Nationwide Access"
            description="Access events from all major universities and campuses in Ethiopia, all in one platform."
          />
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-black">Upcoming Events</h2>
        <div className="flex overflow-x-auto pb-6">
          {events.map((event, idx) => (
            <EventCard key={idx} {...event} />
          ))}
        </div>
      </section>

      {/* Universities */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-black">Top Universities</h2>
        <Marquee gradient={false} speed={50} className="overflow-hidden gap-6">
          {universities.map((uni, idx) => (
            <UniversityCard key={idx} {...uni} />
          ))}
        </Marquee>
      </section>
    </main>
  );
}
