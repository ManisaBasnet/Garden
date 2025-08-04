import React from 'react';
import { Users, Heart, Sprout } from "lucide-react";

const Mission = () => {
  const missions = [
    {
      title: 'Passion for Plants',
      description:
        'Our love for plants drives everything we do. We carefully select each variety to ensure you get healthy, vibrant plants that will thrive in your space.',
      icon: <Heart className="w-8 h-8 text-green-600" />,
      bg: 'bg-green-100',
      ring: 'ring-green-200',
    },
    {
      title: 'Expert Guidance',
      description:
        'Our knowledgeable team provides personalized advice and support to help both beginners and experienced gardeners succeed.',
      icon: <Users className="w-8 h-8 text-blue-600" />,
      bg: 'bg-blue-100',
      ring: 'ring-blue-200',
    },
    {
      title: 'Sustainable Practices',
      description:
        "We're committed to environmentally friendly practices, from organic growing methods to eco-conscious packaging and pest management.",
      icon: <Sprout className="w-8 h-8 text-amber-600" />,
      bg: 'bg-amber-100',
      ring: 'ring-amber-200',
    },
  ];

  return (
    <>
      <section className="py-16 px-14 bg-white">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We believe that everyone deserves access to quality plants and expert guidance to create their perfect
              garden sanctuary.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {missions.map((item, index) => (
              <div
                key={index}
                className={`bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:ring-1 transition-all ${item.ring}`}
              >
                <div className="p-8 text-center">
                  <div className={`${item.bg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Mission;
