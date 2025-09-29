import { NavLink } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award, Calendar, Phone, MessageCircle } from "lucide-react";
import heroImage from "../assets/lassroomImage.jpg";
import classroomImage from "../assets/lassroomImage.jpg";
import libraryImage from "../assets/lassroomImage.jpg";
import playgroundImage from "../assets/lassroomImage.jpg";

const Index = () => {
  const highlights = [
    {
      icon: BookOpen,
      title: "CBSE Curriculum",
      description: "Comprehensive curriculum from Nursery to Class 12 following CBSE guidelines"
    },
    {
      icon: Users,
      title: "Expert Faculty",
      description: "Highly qualified and experienced teachers dedicated to student success"
    },
    {
      icon: Award,
      title: "95% Results",
      description: "Consistent excellent board results and academic achievements"
    }
  ];

  const facilities = [
    { image: classroomImage, title: "Smart Classrooms", description: "Modern digital learning environment" },
    { image: libraryImage, title: "Well-Stocked Library", description: "Extensive collection of books and resources" },
    { image: playgroundImage, title: "Sports Facilities", description: "Multi-purpose playground and sports equipment" }
  ];

  const upcomingEvents = [
    { date: "15 Dec", title: "Annual Day Celebration", venue: "School Auditorium" },
    { date: "28 Dec", title: "Winter Sports Meet", venue: "School Playground" },
    { date: "5 Jan", title: "Science Exhibition", venue: "Science Block" }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="School Campus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-700/70"></div>
        </div>

        <div className="relative container mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Empowering Students with Knowledge & Values
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-fade-in">
            Join Azad Hindi Vidyalaya, a premier CBSE affiliated school committed to providing quality education and nurturing young minds for a bright future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition">
              <MessageCircle className="h-5 w-5 mr-2" />
              Admissions Open - Inquire Now
            </button>
            <button className="flex items-center justify-center px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition">
              <Phone className="h-5 w-5 mr-2" />
              Call +91 98765 43210
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: "25+", label: "Years Excellence" },
              { value: "1200+", label: "Happy Students" },
              { value: "95%", label: "Board Results" },
              { value: "50+", label: "Expert Faculty" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Highlights */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-700 mb-4">Why Choose Azad Hindi Vidyalaya?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover what makes us the preferred choice for quality education in the region
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-blue-700 mb-4">{highlight.title}</h3>
                  <p className="text-gray-600">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-700 mb-4">World-Class Facilities</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Modern infrastructure designed to provide the best learning environment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-blue-700 mb-2">{facility.title}</h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <NavLink to="/facilities">
              <button className="flex items-center justify-center mx-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition">
                Explore All Facilities
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-700 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600">Stay updated with our latest events and activities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {event.date}
                  </div>
                  <Calendar className="h-5 w-5 text-blue-700" />
                </div>
                <h3 className="font-bold text-lg text-blue-700 mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm">{event.venue}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <NavLink to="/events">
              <button className="flex items-center justify-center mx-auto px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition">
                View All Events
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our School Family?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Give your child the best foundation for their bright future. Contact us today for admission inquiries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition">
              <MessageCircle className="h-5 w-5 mr-2" />
              Apply Now via WhatsApp
            </button>
            <button className="flex items-center justify-center px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition">
              <Phone className="h-5 w-5 mr-2" />
              Schedule Campus Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
