import React from 'react'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 })

  return (
    <section ref={ref} className="py-16 px-4 md:px-6 bg-[#45a837] text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">
              {inView && <CountUp end={25} duration={2} />}+
            </div>
            <p className="text-green-100">Years of Experience</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">
              {inView && <CountUp end={10000} duration={2} separator="," />}+
            </div>
            <p className="text-green-100">Happy Customers</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">
              {inView && <CountUp end={500} duration={2} />}+
            </div>
            <p className="text-green-100">Plant Varieties</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">
              {inView && <CountUp end={24} duration={1.5} />}<span>/7</span>
            </div>
            <p className="text-green-100">Plant Care Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
