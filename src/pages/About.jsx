import React from "react";
import { Award, Users, BookOpen, Target, Star, Heart, Globe } from "lucide-react";

const About = () => {
  const visionMissionValues = [
    {
      icon: Target,
      title: "Our Vision",
      desc: "To be a leading educational institution that empowers students with knowledge, values, and skills for a successful future.",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: BookOpen,
      title: "Our Mission",
      desc: "To provide quality education through innovative teaching methods and create a supportive environment for holistic development.",
      color: "from-green-400 to-teal-500",
    },
    {
      icon: Award,
      title: "Our Values",
      desc: "Excellence, Integrity, Compassion, Innovation, and Respect form the foundation of our educational philosophy.",
      color: "from-yellow-400 to-orange-500",
    },
  ];

  const highlights = [
    { value: "25+", label: "Years of Excellence", icon: Star },
    { value: "1200+", label: "Happy Students", icon: Users },
    { value: "95%", label: "Board Results", icon: Globe },
    { value: "50+", label: "Expert Faculty", icon: Heart },
  ];

  return (
    <div className="section-padding bg-gray-50">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            About Azad Hindi Vidyalaya
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Since our establishment, we have been committed to providing exceptional education that nurtures young minds and shapes future leaders.
          </p>
        </div>

        {/* Vision, Mission, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {visionMissionValues.map((item, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-lg shadow-lg p-8 text-center transform hover:-translate-y-2 transition-all duration-300`}
            >
              <div className={`p-4 rounded-full inline-block bg-gradient-to-tr ${item.color} mb-4`}>
                <item.icon className="h-12 w-12 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Principal's Message */}
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-8 md:p-12 mb-16 shadow-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">
                Message from Principal
              </h2>
              <p className="text-muted-foreground mb-4 italic">
                "At Azad Hindi Vidyalaya, we believe that education is not just about academic excellence, but about nurturing the complete personality of a child. Our dedicated faculty and staff work tirelessly to create an environment where every student can thrive and reach their full potential."
              </p>
              <p className="text-muted-foreground mb-6 italic">
                "We are committed to preparing our students for the challenges of tomorrow while instilling in them the values that will make them responsible citizens and leaders of society."
              </p>
              <div className="text-primary font-semibold">
                <p>Dr. Priya Sharma</p>
                <p className="text-sm text-muted-foreground">Principal, Azad Hindi Vidyalaya</p>
              </div>
            </div>
            <div className="w-64 h-64 bg-primary/10 rounded-full mx-auto lg:ml-auto flex items-center justify-center">
              <Users className="h-24 w-24 text-primary animate-bounce" />
            </div>
          </div>
        </div>

        {/* School Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-16">
          {highlights.map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-6 hover:shadow-xl transition duration-300">
              <item.icon className="h-10 w-10 text-primary mx-auto mb-2" />
              <div className="text-4xl font-display font-bold text-primary mb-2">{item.value}</div>
              <p className="text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center py-12 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Learning Journey</h2>
          <p className="mb-6">Enroll your child and be part of a nurturing environment that empowers students to excel.</p>
          <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow hover:shadow-lg transition">
            Contact Admissions
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
