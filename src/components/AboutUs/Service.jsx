import React from 'react';
import item_pot from "../../assets/AboutImg/item_pot.jpg";
import service_landscape from "../../assets/AboutImg/service_landscape.png";
import service_rent from "../../assets/AboutImg/service_rent.jpg";
import service_care from "../../assets/AboutImg/service_care.webp";
import service_potting from "../../assets/AboutImg/service_potting.webp";

const Service = () => {
  const services = [
    {
      title: 'Garden Design & Landscaping',
      description: 'Personalized garden layouts and expert landscaping tailored to your space.',
      img: service_landscape,
      alt: 'Professional garden design consultation',
    },
    {
      title: 'Plant Rental Services',
      description: 'Short-term plant rentals for offices, events, and special occasions with maintenance included.',
      img: service_rent,
      alt: 'Decorative plant rental setup',
    },
    {
      title: 'Plant Maintenance & Care',
      description: 'Ongoing plant care including watering, pruning, and pest management services.',
      img: service_care,
      alt: 'Gardener maintaining plants',
    },
    {
      title: 'Potting & Repotting Services',
      description: 'We help repot your plants with fresh soil and the right containers for healthy growth.',
      img: service_potting,
      alt: 'Repotting a plant into a new pot',
    },
  ];

  return (
    <>
      <section className="py-16 px-20 bg-gray-50">
        <div className="w-full mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a range of services to make your gardening journey smooth and successful
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:scale-[1.03] transition-transform duration-300"
              >
                <img
                  src={service.img}
                  alt={service.alt}
                  width={300}
                  height={200}
                  className="w-full h-40 object-cover object-top rounded-lg mb-6"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-3 text-center">{service.title}</h3>
                <p className="text-gray-600 text-sm text-center">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Service;
