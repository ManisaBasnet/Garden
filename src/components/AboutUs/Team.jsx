import React from 'react'
import sarah from "../../assets/AboutImg/sarah.webp"
import mike from "../../assets/AboutImg/mike.webp"
import emma from "../../assets/AboutImg/emma.jpg"


const Team = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & Head Horticulturist',
      img: sarah,
      desc: 'With 38 years of experience, Sarah founded Green Haven with a vision to make gardening accessible to everyone.',
    },
    {
      name: 'Mike Chen',
      role: 'Plant Care Specialist',
      img: mike,
      desc: 'Mike specializes in plant health and pest management, helping customers solve any plant-related challenges.',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Garden Design Consultant',
      img: emma,
      desc: 'Emma helps customers design beautiful gardens and choose the perfect plants for their specific needs and space.',
    },
  ]

  return (
    <section className="py-16 px-14 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
          <p className="text-lg text-gray-600">
            Our passionate team of horticulturists and garden enthusiasts are here to help you succeed
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              <img
                src={member.img}
                alt={member.name}
                width={200}
                height={200}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-green-600 font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
