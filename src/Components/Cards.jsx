import React from 'react';

const images = [
  'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/159844/classroom-education-learning-teaching-159844.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5212325/pexels-photo-5212325.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1181401/pexels-photo-1181401.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
];

const Cards = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 w-full">
      <h2 className="text-3xl font-semibold text-center">Campus Highlights</h2>
      <p className="text-center text-zinc-600 max-w-2xl mx-auto mt-2">
        A glimpse into our classrooms, activities and campus life that inspire students every day.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-8 w-full">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-md shadow-zinc-200 bg-white"
          >
            <img
              src={image}
              alt={`Campus view ${index + 1}`}
              className="w-full h-52 object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;