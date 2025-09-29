import { useState } from "react";
import classroomImage from "../assets/lassroomImage.jpg";
import libraryImage from "../assets/lassroomImage.jpg";
import playgroundImage from "../assets/lassroomImage.jpg";
import heroImage from "../assets/lassroomImage.jpg";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("campus");

  const galleryItems = {
    campus: [
      { src: heroImage, title: "Main School Building", description: "Our beautiful CBSE affiliated campus" },
      { src: classroomImage, title: "Smart Classroom", description: "Modern learning environment with digital boards" },
      { src: libraryImage, title: "Library", description: "Well-stocked library with thousands of books" },
      { src: playgroundImage, title: "Playground", description: "Spacious playground for sports and recreation" },
    ],
    sports: [
      { src: playgroundImage, title: "Annual Sports Day", description: "Students participating in track and field events" },
      { src: playgroundImage, title: "Cricket Match", description: "Inter-house cricket tournament" },
      { src: playgroundImage, title: "Basketball Court", description: "Students playing basketball during sports period" },
      { src: playgroundImage, title: "Football Practice", description: "School football team during practice session" },
    ],
    cultural: [
      { src: heroImage, title: "Annual Day Performance", description: "Students performing cultural dance" },
      { src: heroImage, title: "Music Competition", description: "Students showcasing their musical talents" },
      { src: heroImage, title: "Drama Performance", description: "School drama club annual performance" },
      { src: heroImage, title: "Art Exhibition", description: "Student artwork displayed in school gallery" },
    ],
    classroom: [
      { src: classroomImage, title: "Interactive Learning", description: "Students engaged in interactive classroom session" },
      { src: classroomImage, title: "Science Experiment", description: "Hands-on learning in science laboratory" },
      { src: classroomImage, title: "Group Discussion", description: "Students participating in group activities" },
      { src: classroomImage, title: "Presentation", description: "Student presenting project to the class" },
    ],
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">School Gallery</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore life at Azad Hindi Vidyalaya through our photo gallery showcasing campus facilities, student activities, and memorable moments.
          </p>
        </div>

        {/* Gallery Tabs */}
        <div className="w-full mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {["campus", "sports", "cultural", "classroom"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-4 rounded-lg font-medium text-sm md:text-base transition ${
                  activeTab === tab
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab === "campus" && "Campus"}
                {tab === "sports" && "Sports"}
                {tab === "cultural" && "Cultural"}
                {tab === "classroom" && "Classroom Life"}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems[activeTab].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer hover:shadow-xl transition"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-colors duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-blue-700 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* School Stats */}
        <div className="mt-20 bg-gradient-to-r from-blue-700 to-blue-500 rounded-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold text-center mb-8">School in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1200+</div>
              <p className="opacity-80">Happy Students</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <p className="opacity-80">Dedicated Teachers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <p className="opacity-80">Years of Excellence</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <p className="opacity-80">Board Results</p>
            </div>
          </div>
        </div>

        {/* Featured Moments */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Featured Moments</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition">
              <h3 className="font-bold text-xl text-blue-700 mb-4">Annual Day Celebration 2024</h3>
              <p className="text-gray-600 mb-6">
                Our annual day celebration was a grand success with mesmerizing performances by students from all grades. The event showcased the diverse talents of our students in dance, music, drama, and public speaking.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Cultural Dance</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Drama</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Music</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition">
              <h3 className="font-bold text-xl text-blue-700 mb-4">Sports Championship Victory</h3>
              <p className="text-gray-600 mb-6">
                Our school cricket team won the inter-school championship, making us proud. The victory was a result of months of dedicated practice and the excellent guidance of our sports teachers.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Cricket</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Champions</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Team Work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
