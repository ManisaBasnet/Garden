import React from 'react'

const Stats = () => {
  return (
  <>
  <section className="py-16 px-4 md:px-6 bg-green-600 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">38+</div>
              <p className="text-green-100">Years of Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <p className="text-green-100">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-green-100">Plant Varieties</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-green-100">Plant Care Support</p>
            </div>
          </div>
        </div>
      </section>
  </>
  )
}

export default Stats
