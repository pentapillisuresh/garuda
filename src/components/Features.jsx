// components/Features.js
import React from 'react';

const Features = () => {
  const features = [
    {
      title: "Quick Ride Booking",
      description: "Book rides in seconds with auto-detect location and multiple vehicle options at your fingertips."
    },
    {
      title: "Multiple Vehicle Types",
      description: "Choose from Bike, Auto, Mini, Sedan, or SUV - the perfect ride for every need and budget."
    },
    {
      title: "Secure Payment Options",
      description: "Multiple payment methods including cash, UPI, cards, and eTaxi wallet with encrypted security."
    },
    {
      title: "Fare Estimate Display",
      description: "See transparent fare estimates before booking with no hidden charges or surprises."
    },
    {
      title: "Ride History & Ratings",
      description: "Access complete ride history and rate your experience to help improve our service quality."
    },
    {
      title: "24/7 Support",
      description: "Get instant help with ride disputes, complaints, or any assistance you need anytime."
    }
  ];

  return (
    <section id="features" className="py-16 bg-white relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
        }}
      ></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Features That Make Every Ride Smooth
          </h2>
          <div className="w-20 h-1 bg-[#54A23F] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From instant booking to secure payments and reliable service
          </p>
        </div>
        
        {/* Features Grid - 3 columns layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-[#54A23F] group"
            >
              {/* Number Indicator */}
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-[#54A23F] rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <div className="w-6 h-1 bg-[#54A23F] group-hover:w-12 transition-all duration-300"></div>
              </div>
              
              {/* Content */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-[#54A23F] rounded-xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">2-3 sec</div>
              <div className="text-lg font-medium opacity-90">Fast App Loading</div>
            </div>
            
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-lg font-medium opacity-90">Active Drivers</div>
            </div>
            
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg font-medium opacity-90">Ride Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;