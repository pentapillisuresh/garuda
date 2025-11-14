import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      title: "Download & Sign Up",
      description: "Download the app and register with your mobile number using OTP verification",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      )
    },
    {
      number: "2",
      title: "Set Pickup & Drop",
      description: "Auto-detect your location or enter manually, then choose your destination",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      number: "3",
      title: "Choose Vehicle",
      description: "Select from Bike, Auto, Mini, Sedan, or SUV based on your needs and budget",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    },
    {
      number: "4",
      title: "Confirm Booking",
      description: "Review fare estimate, select payment method, and confirm your ride",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
    {
      number: "5",
      title: "Enjoy Your Ride",
      description: "Your driver arrives, complete your journey and rate your experience",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            How It Works
          </h2>
          <div className="w-16 h-1 bg-[#54A23F] mx-auto mb-4"></div>
          <p className="text-gray-600">
            Simple steps to book your ride with Garuda Vahanam
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="relative max-w-5xl mx-auto">
            {/* Connector Line */}
            <div className="absolute left-20 right-20 top-8 h-0.5 bg-gray-300"></div>
            
            <div className="grid grid-cols-5 gap-4">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center group">
                  {/* Step Circle */}
                  <div className="relative mb-4 z-10">
                    <div className="w-16 h-16 bg-[#54A23F] rounded-full flex items-center justify-center shadow-lg border-4 border-white group-hover:bg-[#4a8f36] transition-colors duration-300">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200">
                      <span className="text-gray-900 font-bold text-xs">{step.number}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-2">
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#54A23F] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="max-w-md mx-auto">
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 bg-[#54A23F] rounded-full flex items-center justify-center shadow-lg border-4 border-white group-hover:bg-[#4a8f36] transition-colors duration-300">
                      {step.icon}
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200">
                      <span className="text-gray-900 font-bold text-xs">{step.number}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[#54A23F] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;