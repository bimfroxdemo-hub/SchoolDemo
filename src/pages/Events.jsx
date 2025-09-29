import React from "react";

const Events = () => {
  const upcomingEvents = [
    {
      date: "15 Dec 2024",
      title: "Annual Day Celebration",
      description: "Grand celebration showcasing student talents with cultural performances, drama, and music.",
      venue: "School Auditorium",
      time: "6:00 PM onwards"
    },
    {
      date: "28 Dec 2024",
      title: "Winter Sports Meet",
      description: "Inter-house sports competition featuring athletics, team sports, and recreational games.",
      venue: "School Playground",
      time: "9:00 AM - 4:00 PM"
    },
    {
      date: "5 Jan 2025",
      title: "Science Exhibition",
      description: "Students showcase innovative science projects and experiments across all grades.",
      venue: "Science Block",
      time: "10:00 AM - 3:00 PM"
    }
  ];

  const pastEvents = [
    {
      title: "Independence Day Celebration",
      date: "15 Aug 2024",
      description: "Patriotic celebration with flag hoisting, cultural programs, and speeches by students."
    },
    {
      title: "Teacher's Day Special",
      date: "5 Sep 2024",
      description: "Students honored their teachers with special performances and appreciation events."
    },
    {
      title: "Diwali Celebration",
      date: "25 Oct 2024",
      description: "Festival of lights celebrated with rangoli competition, cultural programs, and sweets distribution."
    }
  ];

  const achievements = [
    {
      title: "State Level Science Fair",
      position: "1st Prize",
      student: "Arjun Sharma - Class X",
      description: "Won first prize in state-level science fair for innovative water purification project."
    },
    {
      title: "Inter-School Cricket Tournament",
      position: "Champions",
      student: "School Cricket Team",
      description: "Our cricket team won the district level inter-school cricket championship."
    },
    {
      title: "Art Competition",
      position: "Gold Medal",
      student: "Priya Gupta - Class VIII",
      description: "Secured gold medal in city-level art competition for oil painting category."
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">Events & Activities</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the vibrant life at Azad Hindi Vidyalaya through our exciting events, celebrations, and student achievements.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {event.date}
                  </div>
                  <span className="text-blue-700 text-lg">📅</span>
                </div>
                <h3 className="font-bold text-xl text-blue-700 mb-3">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center">
                    <span className="mr-2">📍</span> {event.venue}
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">⏰</span> {event.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Recent Celebrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center mb-4">
                  <span className="text-blue-700 text-lg mr-3">🎵</span>
                  <div className="text-sm text-blue-700 font-semibold bg-blue-100 px-2 py-1 rounded">
                    {event.date}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-blue-700 mb-3">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Student Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-12">Student Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center mb-4">
                  <span className="text-yellow-500 text-2xl mr-3">🏆</span>
                  <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {achievement.position}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-blue-700 mb-2">{achievement.title}</h3>
                <p className="text-blue-700 font-semibold mb-3">{achievement.student}</p>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Annual Events Calendar */}
        <div className="bg-gray-200 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">Annual Events Calendar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-lg mb-4 text-blue-700">Cultural Events</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex justify-between">
                  <span>• Annual Day Celebration</span>
                  <span className="text-blue-700 font-medium">December</span>
                </li>
                <li className="flex justify-between">
                  <span>• Cultural Fest</span>
                  <span className="text-blue-700 font-medium">February</span>
                </li>
                <li className="flex justify-between">
                  <span>• Music & Dance Competition</span>
                  <span className="text-blue-700 font-medium">March</span>
                </li>
                <li className="flex justify-between">
                  <span>• Art Exhibition</span>
                  <span className="text-blue-700 font-medium">November</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4 text-blue-700">Academic & Sports</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex justify-between">
                  <span>• Science Exhibition</span>
                  <span className="text-blue-700 font-medium">January</span>
                </li>
                <li className="flex justify-between">
                  <span>• Sports Day</span>
                  <span className="text-blue-700 font-medium">December</span>
                </li>
                <li className="flex justify-between">
                  <span>• Inter-House Competition</span>
                  <span className="text-blue-700 font-medium">September</span>
                </li>
                <li className="flex justify-between">
                  <span>• Math Olympiad</span>
                  <span className="text-blue-700 font-medium">October</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Events;
