import { BookOpen, Users, Calendar, Download, Star, Globe } from "lucide-react";
import { useState } from "react";

const Academics = () => {
  const [activeTab, setActiveTab] = useState("primary");

  const curriculum = {
    primary: {
      title: "Primary School",
      sections: [
        {
          heading: "Core Subjects",
          items: [
            "English Language & Literature",
            "Hindi Language",
            "Mathematics",
            "Environmental Studies",
            "General Knowledge",
          ],
        },
        {
          heading: "Co-curricular",
          items: [
            "Art & Craft",
            "Physical Education",
            "Music & Dance",
            "Computer Basics",
            "Moral Education",
          ],
        },
      ],
    },
    middle: {
      title: "Middle School",
      sections: [
        {
          heading: "Core Subjects",
          items: [
            "English Language & Literature",
            "Hindi Language",
            "Mathematics",
            "Science",
            "Social Studies",
            "Sanskrit",
          ],
        },
        {
          heading: "Additional Subjects",
          items: [
            "Computer Science",
            "Physical Education",
            "Art Education",
            "Work Experience",
            "Value Education",
          ],
        },
      ],
    },
    senior: {
      title: "Senior School",
      sections: [
        {
          heading: "Science Stream",
          items: ["Physics", "Chemistry", "Mathematics/Biology", "English", "Physical Education"],
        },
        {
          heading: "Commerce Stream",
          items: ["Accountancy", "Business Studies", "Economics", "English", "Mathematics"],
        },
        {
          heading: "Arts Stream",
          items: ["History", "Geography", "Political Science", "English", "Economics"],
        },
      ],
    },
  };

  const faculty = [
    {
      icon: Users,
      title: "Qualified Teachers",
      desc: "All our teachers are highly qualified with degrees from reputed universities and extensive teaching experience.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: BookOpen,
      title: "Continuous Training",
      desc: "Regular professional development programs ensure our teachers stay updated with latest educational methodologies.",
      color: "from-green-400 to-teal-500",
    },
    {
      icon: Calendar,
      title: "Individual Attention",
      desc: "Small class sizes ensure personalized attention and support for every student's academic journey.",
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <div className="section-padding bg-gray-50">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Academic Excellence
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive curriculum from Nursery to Class 12, affiliated with CBSE, designed to foster critical thinking and holistic development.
          </p>
        </div>

        {/* Curriculum Tabs */}
        <div className="mb-16">
          <div className="flex justify-center mb-6 gap-4">
            {["primary", "middle", "senior"].map((tab) => (
              <button
                key={tab}
                className={`px-5 py-2 font-semibold rounded-lg transition ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "primary"
                  ? "Primary (Nursery-V)"
                  : tab === "middle"
                  ? "Middle (VI-VIII)"
                  : "Senior (IX-XII)"}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300">
            <h3 className="text-2xl font-display font-bold text-primary mb-6">
              {curriculum[activeTab].title}
            </h3>
            <div
              className={`grid gap-6 ${
                activeTab === "senior" ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {curriculum[activeTab].sections.map((section, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg shadow hover:shadow-xl transition-all"
                >
                  <h4 className="font-semibold text-lg mb-3">{section.heading}</h4>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {section.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Faculty Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">
            Our Faculty
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faculty.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-tr ${item.color}`}
                >
                  <item.icon className="h-12 w-12 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Calendar */}
        <div className="text-center py-12 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl text-white shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Academic Calendar</h2>
          <p className="mb-8">Download our academic calendar for important dates, holidays, and examination schedules.</p>
          <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full shadow hover:shadow-lg transition flex items-center justify-center mx-auto">
            <Download className="h-4 w-4 mr-2" />
            Download Academic Calendar 2024-25
          </button>
        </div>
      </div>
    </div>
  );
};

export default Academics;
