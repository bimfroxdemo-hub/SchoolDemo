import { MessageCircle, Download, Star, CalendarCheck, ClipboardList } from "lucide-react";

const Admissions = () => {
  const steps = [
    {
      step: 1,
      title: "Inquiry",
      desc: "Contact us via WhatsApp or visit our campus for admission inquiry",
      icon: Star,
      color: "from-blue-400 to-indigo-500",
    },
    {
      step: 2,
      title: "Application",
      desc: "Fill the admission form with required documents",
      icon: ClipboardList,
      color: "from-green-400 to-teal-500",
    },
    {
      step: 3,
      title: "Assessment",
      desc: "Student interaction and parent meeting",
      icon: CalendarCheck,
      color: "from-purple-400 to-pink-500",
    },
    {
      step: 4,
      title: "Confirmation",
      desc: "Fee payment and admission confirmation",
      icon: Star,
      color: "from-yellow-400 to-orange-500",
    },
  ];

  const fees = [
    {
      title: "Primary (Nursery-V)",
      fees: [
        "Registration Fee: ₹2,000",
        "Admission Fee: ₹15,000",
        "Annual Fee: ₹45,000",
        "Total: ₹62,000",
      ],
    },
    {
      title: "Middle (VI-VIII)",
      fees: [
        "Registration Fee: ₹2,000",
        "Admission Fee: ₹20,000",
        "Annual Fee: ₹55,000",
        "Total: ₹77,000",
      ],
    },
    {
      title: "Senior (IX-XII)",
      fees: [
        "Registration Fee: ₹2,000",
        "Admission Fee: ₹25,000",
        "Annual Fee: ₹65,000",
        "Total: ₹92,000",
      ],
    },
  ];

  return (
    <div className="section-padding bg-gray-50">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Admissions 2024-25
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-4">
            Join the Azad Hindi Vidyalaya family and give your child the best foundation for their bright future.
          </p>
          <div className="inline-block bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full px-6 py-2 shadow-lg">
            <p className="text-white font-semibold">🎓 Admissions Open Now! Limited Seats Available</p>
          </div>
        </div>

        {/* Admission Process */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">
            Admission Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-tr ${item.color} text-white text-2xl font-bold`}
                >
                  {item.step}
                </div>
                <item.icon className="h-6 w-6 mx-auto mb-2 text-gray-50" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Age Criteria */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">Age Criteria</h2>
          <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
            <table className="w-full border-collapse">
              <thead className="bg-blue-50">
                <tr>
                  <th className="text-left py-3 px-4 font-display font-semibold">Class</th>
                  <th className="text-left py-3 px-4 font-display font-semibold">Age Criteria</th>
                  <th className="text-left py-3 px-4 font-display font-semibold">Cut-off Date</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Nursery</td>
                  <td className="py-3 px-4">3+ years</td>
                  <td className="py-3 px-4">31st March 2024</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">KG-I</td>
                  <td className="py-3 px-4">4+ years</td>
                  <td className="py-3 px-4">31st March 2024</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">KG-II</td>
                  <td className="py-3 px-4">5+ years</td>
                  <td className="py-3 px-4">31st March 2024</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 px-4">Class I</td>
                  <td className="py-3 px-4">6+ years</td>
                  <td className="py-3 px-4">31st March 2024</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Class II onwards</td>
                  <td className="py-3 px-4">As per previous class + 1 year</td>
                  <td className="py-3 px-4">31st March 2024</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Fee Structure */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">Fee Structure Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fees.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition-all duration-300">
                <h3 className="font-display font-bold text-xl text-primary mb-4">{item.title}</h3>
                <div className="space-y-2 text-muted-foreground">
                  {item.fees.map((fee, i) => (
                    <p key={i} className={fee.startsWith("Total") ? "text-primary font-semibold" : ""}>{fee}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Required Documents */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">Required Documents</h2>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-4">For New Admissions</h4>
                <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                  <li>Birth Certificate (Original + 2 copies)</li>
                  <li>Aadhar Card of Student (2 copies)</li>
                  <li>Passport size photographs (6 nos.)</li>
                  <li>Aadhar Card of Parents (2 copies each)</li>
                  <li>Address Proof (2 copies)</li>
                  <li>Medical Certificate</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-4">For Transfer Students</h4>
                <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                  <li>Transfer Certificate (Original)</li>
                  <li>Previous School Report Card</li>
                  <li>Character Certificate</li>
                  <li>Migration Certificate (if applicable)</li>
                  <li>All documents from new admissions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-8 md:p-12 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Ready to Join Our Family?</h2>
          <p className="text-white/90 text-lg mb-8">Contact us today for admission inquiries and campus visit</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp Inquiry
            </button>
            <button className="border border-white text-white font-semibold px-6 py-3 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-700 transition">
              <Download className="h-4 w-4 mr-2" />
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
