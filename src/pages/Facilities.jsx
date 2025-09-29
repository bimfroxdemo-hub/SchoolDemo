import classroomImage from "../assets/lassroomImage.jpg";
import libraryImage from "../assets/lassroomImage.jpg";
import playgroundImage from "../assets/lassroomImage.jpg";

const Facilities = () => {
  const facilities = [
    {
      title: "Smart Classrooms",
      description: "Interactive digital boards and modern teaching aids in every classroom for enhanced learning experience.",
      image: classroomImage
    },
    {
      title: "Well-Stocked Library",
      description: "Extensive collection of books, journals, and digital resources to support academic and personal growth.",
      image: libraryImage
    },
    {
      title: "Science Laboratories",
      description: "Fully equipped Physics, Chemistry, and Biology labs with modern instruments and safety measures.",
      image: null
    },
    {
      title: "Computer Lab",
      description: "State-of-the-art computer lab with latest hardware and software for digital literacy.",
      image: null
    },
    {
      title: "Art & Craft Room",
      description: "Creative spaces for students to explore their artistic talents and express creativity.",
      image: null
    },
    {
      title: "Cafeteria",
      description: "Hygienic cafeteria serving nutritious meals and snacks prepared under strict quality standards.",
      image: null
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">World-Class Facilities</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our modern infrastructure and state-of-the-art facilities create an environment that fosters learning, creativity, and overall development.
          </p>
        </div>

        {/* Main Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {facilities.map((facility, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              {facility.image ? (
                <div className="h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="h-48 bg-blue-600 rounded-t-lg flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">🏫</span>
                </div>
              )}
              <div className="p-6">
                <h3 className="font-bold text-xl text-blue-700 mb-3">{facility.title}</h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sports & Recreation */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Sports & Recreation</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={playgroundImage}
                alt="School Playground"
                className="rounded-lg w-full h-64 object-cover shadow-md"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-700 mb-4">Multi-Purpose Playground</h3>
              <p className="text-gray-600 mb-6">
                Our spacious playground accommodates various sports activities and provides ample space for physical education classes and recreational activities.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Outdoor Sports</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Cricket</li>
                    <li>• Football</li>
                    <li>• Basketball</li>
                    <li>• Volleyball</li>
                  </ul>
                </div>
                <div className="bg-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Indoor Sports</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Table Tennis</li>
                    <li>• Chess</li>
                    <li>• Carrom</li>
                    <li>• Badminton</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <span className="text-blue-700 text-4xl mb-4 block">🚌</span>
              <h3 className="text-xl font-bold mb-4">Transportation</h3>
              <p className="text-gray-600">
                Safe and reliable bus service covering major routes in the city with GPS tracking and trained drivers.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <span className="text-blue-700 text-4xl mb-4 block">🍽️</span>
              <h3 className="text-xl font-bold mb-4">Meal Program</h3>
              <p className="text-gray-600">
                Nutritious and balanced meals prepared in our hygienic kitchen following FSSAI guidelines.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <div className="w-12 h-12 bg-blue-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">24/7</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Security</h3>
              <p className="text-gray-600">
                Round-the-clock security with CCTV surveillance and trained security personnel ensuring student safety.
              </p>
            </div>
          </div>
        </div>

        {/* Infrastructure Highlights */}
        <div className="bg-gray-200 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">Infrastructure Highlights</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">50+</div>
              <p className="text-gray-700">Spacious Classrooms</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">5</div>
              <p className="text-gray-700">Science Laboratories</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">3</div>
              <p className="text-gray-700">Computer Labs</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">10</div>
              <p className="text-gray-700">Acres Campus</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Facilities;
