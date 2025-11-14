import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
    const faqs = [
        {
            question: "How do I book a ride?",
            answer: "Download the app, set your pickup and drop locations, choose your vehicle type, and confirm the booking. It's that simple!"
        },
        {
            question: "What payment methods are accepted?",
            answer: "We accept cash, UPI, credit/debit cards, and eTaxi wallet payments. All digital payments are securely encrypted."
        },
        {
            question: "What if my payment fails?",
            answer: "Failed payments are automatically refunded within 24 hours. If you face any issues, contact our 24/7 support team."
        },
        {
            question: "What vehicle types are available?",
            answer: "We offer multiple options: Bike for quick solo trips, Auto for short distances, Mini for budget rides, Sedan for comfort, and SUV for group travel."
        },
        {
            question: "How is the fare calculated?",
            answer: "Fares are calculated based on distance traveled and time taken, with transparent pricing shown before you confirm your ride."
        }
    ];

    const [openIndex, setOpenIndex] = React.useState(0);

    return (
        <section id="faq" className="py-16 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        Frequently Asked Questions
                    </h2>
                    <div className="w-16 h-1 bg-[#54A23F] mx-auto mb-4"></div>
                    <p className="text-gray-600">
                        Everything you need to know about Garuda Vahanam
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors duration-200"
                        >
                            <button
                                className="w-full px-6 py-4 text-left flex items-center justify-between"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            >
                                <h3 className="text-base font-semibold text-gray-900 pr-4">
                                    {faq.question}
                                </h3>
                                {openIndex === index ? (
                                    <ChevronUp className="w-4 h-4 text-[#54A23F] flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                )}
                            </button>

                            {openIndex === index && (
                                <div className="px-6 pb-4">
                                    <div className="w-8 h-0.5 bg-[#54A23F] mb-3"></div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Bottom Section */}
                <div className="text-center mt-8">
                    <p className="text-gray-500 text-sm mb-4">
                        Still have questions? We're here to help.
                    </p>
                    <button className="px-6 py-2.5 bg-[#54A23F] text-white text-sm font-medium rounded hover:bg-[#4a8f36] transition-colors duration-300">
                        Contact Support
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FAQ;