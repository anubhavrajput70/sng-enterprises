import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiCheckCircle, 
  HiLightBulb, 
  HiShieldCheck,
  HiUserGroup,
  HiTrendingUp,
  HiAcademicCap
} from 'react-icons/hi';

const About = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [missionRef, missionInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const values = [
    {
      icon: <HiCheckCircle />,
      title: 'Quality First',
      description: 'We never compromise on product quality. Every item in our catalog meets stringent quality standards and comes from verified manufacturers.',
    },
    {
      icon: <HiShieldCheck />,
      title: 'Trust & Reliability',
      description: 'Building long-term relationships through consistent, reliable service and honest business practices that our clients can depend on.',
    },
    {
      icon: <HiUserGroup />,
      title: 'Customer-Centric',
      description: 'Your success is our priority. We provide personalized solutions, expert guidance, and support at every step of your project.',
    },
    {
      icon: <HiTrendingUp />,
      title: 'Innovation',
      description: 'Staying ahead with the latest industry trends and technologies to offer cutting-edge solutions for modern infrastructure needs.',
    },
    {
      icon: <HiLightBulb />,
      title: 'Expertise',
      description: 'Decades of combined industry experience enabling us to provide technical consultation and problem-solving for complex projects.',
    },
    {
      icon: <HiAcademicCap />,
      title: 'Continuous Improvement',
      description: 'Constantly evolving our processes, expanding our product range, and enhancing our service to exceed industry standards.',
    },
  ];

  const achievements = [
    'Over 10 years of industry excellence',
    'Partnerships with 9+ premium global brands',
    'Successfully completed 500+ projects',
    'Serving residential, commercial & industrial sectors',
    'Pan-India distribution network',
    'ISO certified quality management',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={headerRef}
        className="relative py-24 bg-gradient-to-br from-neutral-black via-neutral-darkgray to-neutral-gray text-neutral-white"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading">
              About <span className="text-gradient">SNG ENTERPRISES</span>
            </h1>
            <p className="text-xl text-neutral-lightgray">
              Building Infrastructure, Delivering Excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-neutral-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-neutral-black">
                Who We Are
              </h2>
              <div className="space-y-4 text-neutral-gray leading-relaxed">
                <p>
                  <strong className="text-neutral-black">SNG ENTERPRISES</strong> is a trusted name in the plumbing, 
                  piping, and industrial systems sector. Established with a vision to provide premium quality products 
                  and exceptional service, we have grown to become a preferred supplier for residential, commercial, 
                  and industrial projects across the region.
                </p>
                <p>
                  Our success is built on strong partnerships with the world's leading manufacturers and a deep 
                  commitment to customer satisfaction. We understand that quality infrastructure is the foundation 
                  of any successful project, which is why we ensure every product we supply meets the highest 
                  standards of excellence.
                </p>
                <p>
                  Based in Dehradun, we serve clients throughout India with a comprehensive range of plumbing 
                  solutions, piping systems, water treatment products, sanitary ware, and industrial equipment. 
                  Our team of experienced professionals is dedicated to helping you find the right solutions for 
                  your specific needs.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary-lightgold p-8 rounded-sm"
            >
              <h3 className="text-2xl font-bold mb-6 text-neutral-black">
                Key Achievements
              </h3>
              <ul className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <HiCheckCircle className="text-primary-gold text-2xl mt-1 flex-shrink-0" />
                    <span className="text-neutral-black">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section ref={missionRef} className="py-20 bg-neutral-lightgray">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={missionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="bg-neutral-white p-10 rounded-sm shadow-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-gold to-primary-darkgold rounded-sm mb-6">
                <HiLightBulb className="text-neutral-white text-3xl" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-neutral-black">Our Mission</h3>
              <p className="text-neutral-gray leading-relaxed">
                To be the most trusted supplier of plumbing and industrial solutions by consistently delivering 
                superior quality products, innovative solutions, and exceptional customer service. We aim to 
                contribute to building better infrastructure while maintaining the highest standards of business 
                ethics and environmental responsibility.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={missionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-neutral-white p-10 rounded-sm shadow-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-gold to-primary-darkgold rounded-sm mb-6">
                <HiTrendingUp className="text-neutral-white text-3xl" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-neutral-black">Our Vision</h3>
              <p className="text-neutral-gray leading-relaxed">
                To become the leading distribution partner for premium plumbing and industrial products across 
                India, recognized for our commitment to quality, reliability, and customer success. We envision 
                a future where every project we support stands as a testament to superior craftsmanship and 
                sustainable building practices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 bg-neutral-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle mx-auto">
              The principles that guide every decision we make and every relationship we build
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-neutral-lightgray p-8 rounded-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-gold to-primary-darkgold rounded-sm mb-6 text-neutral-white text-3xl group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-neutral-black">{value.title}</h3>
                <p className="text-neutral-gray leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-neutral-black to-neutral-darkgray text-neutral-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Why Partner with <span className="text-gradient">SNG ENTERPRISES</span>
            </h2>
            <p className="text-xl text-neutral-lightgray mb-12">
              When you choose SNG ENTERPRISES, you're not just getting a supplier – you're gaining a committed 
              partner dedicated to your project's success. Our extensive product range, technical expertise, 
              competitive pricing, and unwavering commitment to quality make us the preferred choice for 
              contractors, builders, architects, and project managers across the region.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/products" className="btn-primary">
                View Our Products
              </a>
              <a href="/contact" className="btn-secondary !text-neutral-white !border-neutral-white hover:!text-neutral-black">
                Contact Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
