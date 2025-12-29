// app/careers/page.jsx
'use client';

import { useState } from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';

export default function CareersPage() {
  const [expandedJob, setExpandedJob] = useState(null);

  // New roles for e-commerce / shopping cart context
  const jobs = [
    {
      id: 1,
      title: "Product Manager",
      dept: "Product",
      level: "Mid-Senior",
      location: "Remote",
      salary: "₹15L - ₹25L",
      skills: ["Roadmap Planning", "Stakeholder Management", "Agile"]
    },
    {
      id: 2,
      title: "Growth Marketing Specialist",
      dept: "Marketing",
      level: "Mid-Level",
      location: "Hybrid",
      salary: "₹10L - ₹18L",
      skills: ["SEO", "Email Marketing", "Paid Ads"]
    },
    {
      id: 3,
      title: "Customer Success Associate",
      dept: "Operations",
      level: "Junior",
      location: "On-site",
      salary: "₹5L - ₹8L",
      skills: ["CRM", "Support Tickets", "Customer Retention"]
    },
    {
      id: 4,
      title: "Data Analyst",
      dept: "Analytics",
      level: "Mid-Level",
      location: "Remote",
      salary: "₹8L - ₹14L",
      skills: ["SQL", "Excel", "Data Visualization"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Build Your Career With Us</h1>
          <p className="text-lg sm:text-xl text-blue-100">Join a team building the future of e-commerce</p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-black">Why Join Our Team?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-black">
          {[
            { icon: "🚀", title: "Innovation", desc: "Work on cutting-edge products" },
            { icon: "💼", title: "Career Growth", desc: "Fast track promotions" },
            { icon: "🤝", title: "Team Culture", desc: "Collaborative environment" },
            { icon: "⚡", title: "Work-Life Balance", desc: "Flexible schedules" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-black text-center mb-12">Open Positions</h2>
        <div className="space-y-4">
          {jobs.map(job => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
            >
              <button
                onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{job.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-2">{job.dept} • {job.level} • {job.location}</p>
                  <p className="text-blue-700 font-bold">{job.salary}</p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {job.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <ArrowRight className={`w-6 h-6 text-blue-600 transition-transform ${expandedJob === job.id ? 'rotate-90' : ''}`} />
              </button>

              {expandedJob === job.id && (
                <div className="border-t bg-gray-50 p-6">
                  <h4 className="font-bold text-lg mb-4">Responsibilities</h4>
                  <ul className="space-y-2 mb-6 text-gray-700 list-disc list-inside">
                    <li>Drive initiatives to improve customer experience</li>
                    <li>Collaborate with cross-functional teams</li>
                    <li>Analyze data to optimize performance</li>
                    <li>Report key metrics to management</li>
                  </ul>
                  <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all">
                    Apply Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Didn't Find the Right Role?</h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-6">Send us your resume and we'll reach out for future opportunities.</p>
          <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:shadow-lg transition-all hover:scale-105">
            Send Resume
          </button>
        </div>
      </section>
    </div>
  );
}
