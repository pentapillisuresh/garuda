import React from 'react';
import { Star, MessageCircle, ThumbsUp } from 'lucide-react';

const RideReviews = () => {
  const reviews = [
    {
      id: 1,
      username: "Priya Sharma",
      time: "2 hours ago",
      rating: 5,
      comments: 12,
      likes: 24,
      review: "Excellent service! Driver arrived on time and the ride was very comfortable. Will definitely use again.",
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      username: "Rahul Kumar",
      time: "5 hours ago",
      rating: 4,
      comments: 8,
      likes: 15,
      review: "Good experience overall. Clean car and polite driver. Fair pricing compared to other services.",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      username: "Ananya Patel",
      time: "1 day ago",
      rating: 5,
      comments: 5,
      likes: 34,
      review: "Best taxi service in the city! The app is easy to use and drivers are always professional.",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      username: "Arjun Singh",
      time: "1 day ago",
      rating: 4,
      comments: 3,
      likes: 9,
      review: "Reliable service even during peak hours. Multiple vehicle options are very convenient.",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      username: "Sneha Reddy",
      time: "2 days ago",
      rating: 5,
      comments: 7,
      likes: 45,
      review: "Love the payment options! UPI integration makes it so convenient. Great customer support too.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      username: "Vikram Joshi",
      time: "2 days ago",
      rating: 4,
      comments: 4,
      likes: 17,
      review: "Consistent service across different vehicle types. App is fast and booking is hassle-free.",
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop"
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-[#54A23F] fill-[#54A23F]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Customer Reviews
          </h2>
          <div className="w-16 h-1 bg-[#54A23F] mx-auto mb-4"></div>
          <p className="text-gray-600">
            See what our riders are saying about their Garuda Vahanam experience
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Review Image */}
              <div className="h-40 rounded-t-lg relative overflow-hidden">
                <img 
                  src={review.image} 
                  alt={review.username}
                  className="w-full h-full object-cover"
                />
                
                {/* Time Badge */}
                <div className="absolute top-3 right-3">
                  <span className="bg-gray-900 bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                    {review.time}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-900">
                      {review.username}
                    </h3>
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {review.review}
                  </p>
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-xs font-medium">{review.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs font-medium">{review.comments}</span>
                    </div>
                  </div>
                  
                  <button className="px-3 py-1.5 bg-[#54A23F] text-white rounded text-xs font-medium hover:bg-[#4a8f36] transition-colors duration-300">
                    Helpful
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-8">
          <button className="px-6 py-2.5 bg-white text-gray-900 font-medium rounded border border-gray-300 hover:bg-gray-50 transition-colors duration-300">
            View More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default RideReviews;