import { Users, Heart, Globe, ShoppingCart } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      icon: <Heart className="w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Customer First",
      description: "We prioritize your shopping experience and ensure satisfaction every step of the way."
    },
    {
      icon: <ShoppingCart className="w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Seamless Shopping",
      description: "Our platform makes browsing, adding to cart, and checkout effortless."
    },
    {
      icon: <Globe className="w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Global Reach",
      description: "We bring products from around the world right to your doorstep."
    },
    {
      icon: <Users className="w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Supportive Team",
      description: "Our dedicated team is here to assist you with any questions or issues."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Mike Chen",
      role: "Head of Product",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Emma Williams",
      role: "Marketing Director",
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "David Kumar",
      role: "Operations Manager",
      image: "https://randomuser.me/api/portraits/men/85.jpg"
    }
  ];


  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
       
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-indigo-400 rounded-full opacity-20 animate-pulse"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
            Revolutionizing Online Shopping
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-100 leading-relaxed">
            Shop smarter, faster, and easier with our innovative shopping cart platform.
          </p>
        </div>
      </section>

 
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
            Our Mission & Vision
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Building a shopping platform that customers trust and love.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-3">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow hover:shadow-lg transition border-t-4 border-blue-600">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              To provide a smooth, secure, and enjoyable shopping experience for all users.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow hover:shadow-lg transition border-t-4 border-indigo-600">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              To become the go-to platform for online shopping worldwide.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow hover:shadow-lg transition border-t-4 border-purple-600">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-4">Our Values</h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Trust, convenience, innovation, and customer-first approach guide everything we do.
            </p>
          </div>
        </div>
      </section>

    
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What Drives Us</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="group bg-white p-6 sm:p-8 rounded-xl shadow hover:shadow-xl hover:scale-105 transition border border-gray-200"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white mb-4 group-hover:rotate-12 transition-transform">
                {value.icon}
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

   

      
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Meet Our Team</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="text-center bg-white p-6 sm:p-8 rounded-2xl shadow hover:shadow-lg transition hover:-translate-y-1"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full object-cover mb-4"
                loading="lazy"
              />
              <h4 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-indigo-600 font-semibold text-sm sm:text-base">{member.role}</p>
            </div>
          ))}
        </div>
      </section>



     
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Join Our Shopping Revolution
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
            Be part of a platform that makes shopping simple and enjoyable for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-lg transition hover:scale-105 w-full sm:w-auto">
              View Open Positions
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-blue-50 transition w-full sm:w-auto">
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
