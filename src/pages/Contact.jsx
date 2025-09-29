import React from "react";

const Contact = () => {
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get in touch with us for admissions, inquiries, or to schedule a campus visit. We're here to help you find the perfect educational journey for your child.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-bold text-lg mb-2">Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
            <p className="text-gray-600">+91 87654 32109</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-gray-600">info@azadhindividyalaya.edu.in</p>
            <p className="text-gray-600">admissions@azadhindividyalaya.edu.in</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="font-bold text-lg mb-2">Address</h3>
            <p className="text-gray-600">123 Education Street</p>
            <p className="text-gray-600">Knowledge City, State 123456</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="font-bold text-lg mb-2">Office Hours</h3>
            <p className="text-gray-600">Monday - Friday</p>
            <p className="text-gray-600">8:00 AM - 4:00 PM</p>
          </div>
        </div>

        {/* Contact Form and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Parent's Name</label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input 
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input 
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Child's Grade/Class Interested</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700">
                  <option>Select Grade</option>
                  <option>Nursery</option>
                  <option>KG-I</option>
                  <option>KG-II</option>
                  <option>Class I</option>
                  <option>Class II</option>
                  <option>Class III</option>
                  <option>Class IV</option>
                  <option>Class V</option>
                  <option>Class VI</option>
                  <option>Class VII</option>
                  <option>Class VIII</option>
                  <option>Class IX</option>
                  <option>Class X</option>
                  <option>Class XI</option>
                  <option>Class XII</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <div className="flex gap-4">
                <button className="bg-blue-700 text-white px-6 py-3 rounded-lg flex-1 flex items-center justify-center gap-2">
                  📩 Send Message
                </button>
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex-1 flex items-center justify-center gap-2">
                  💬 WhatsApp
                </button>
              </div>
            </form>
          </div>

          {/* Map */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">Visit Our Campus</h2>
            <div className="h-80 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="text-5xl mb-4">📍</div>
                <p className="text-gray-600">Interactive Campus Map</p>
                <p className="text-sm text-gray-600">123 Education Street, Knowledge City</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-blue-700 text-lg mt-1">📍</span>
                <div>
                  <h4 className="font-semibold">Main Entrance</h4>
                  <p className="text-sm text-gray-600">Use the main gate for visitors and new admissions</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-blue-700 text-lg mt-1">⏰</span>
                <div>
                  <h4 className="font-semibold">Visiting Hours</h4>
                  <p className="text-sm text-gray-600">Monday to Friday: 9:00 AM - 3:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-blue-700 text-lg mt-1">📞</span>
                <div>
                  <h4 className="font-semibold">Campus Tour</h4>
                  <p className="text-sm text-gray-600">Call us to schedule a guided campus tour</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-8">Quick Actions</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg flex items-center justify-center gap-2">
              💬 Chat on WhatsApp
            </button>
            <button className="border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-4 rounded-lg flex items-center justify-center gap-2">
              📞 Call for Inquiry
            </button>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg">
              🏫 Schedule Campus Visit
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
