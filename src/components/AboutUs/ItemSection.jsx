import React from 'react';
import item_seed from "../../assets/AboutImg/item_seed.jpg"
import item_flower from "../../assets/AboutImg/item_flower.jpg"
import item_pot from "../../assets/AboutImg/item_pot.jpg"
import item_fertilizer from "../../assets/AboutImg/item_fertilizer.webp"

const ItemSection = () => {
  const items = [
    {
      title: 'Plants & Flowers',
      description: 'Indoor plants, outdoor flowers, trees, shrubs, and seasonal varieties',
      img: item_flower,
      alt: 'Various flowering plants',
    },
    {
      title: 'Seeds',
      description: 'Vegetable seeds, flower seeds, herb seeds and more',
      img: item_seed,
      alt: 'Seed packets display',
    },
    {
      title: 'Pots & Planters',
      description: 'Ceramic pots, plastic planters, hanging baskets, and decorative containers',
      img: item_pot,
      alt: 'Various plant pots and planters',
    },
    {
      title: 'Care Products',
      description: 'Organic fertilizers, soil amendments, and eco-friendly pest control solutions',
      img: item_fertilizer,
      alt: 'Fertilizers and plant care products',
    },
  ];

  return (
    <>
      <section className="py-16 px-20 bg-gray-50">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything for Your Garden
            </h2>
            <p className="text-lg text-gray-600">
              From seeds to full-grown plants, we have everything you need to create your dream garden
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  width={300}
                  height={200}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ItemSection;
