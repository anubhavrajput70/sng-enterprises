import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiCheckCircle, 
  HiShieldCheck, 
  HiTrendingUp, 
  HiUserGroup,
  HiPhone,
  HiChartBar,
  HiLightningBolt,
  HiStar
} from 'react-icons/hi';

const Home = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [brandsRef, brandsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const brands = [
    { name: 'Astral Pipes', description: 'Premium piping solutions' },
    { name: 'Supreme', description: 'Quality plastic products' },
    { name: 'Jindal Stainless (JSL)', description: 'Stainless steel excellence' },
    { name: 'American Standard', description: 'Luxury sanitary ware' },
    { name: 'Grundfos', description: 'Advanced pump systems' },
    { name: 'Zero B', description: 'Water purification systems' },
    { name: 'Grohe', description: 'Premium fittings & fixtures' },
    { name: 'ACO Systems', description: 'Drainage solutions' },
    { name: 'KITEc', description: 'Innovative pipe systems' },
  ];

  const features = [
    {
      icon: <HiShieldCheck />,
      title: 'Quality Assured',
      description: 'All products from verified manufacturers with quality certifications and warranties.',
    },
    {
      icon: <HiTrendingUp />,
      title: 'Wide Range',
      description: 'Comprehensive selection of plumbing, piping, and industrial system products.',
    },
    {
      icon: <HiUserGroup />,
      title: 'Expert Support',
      description: 'Dedicated team providing technical guidance and customer support.',
    },
    {
      icon: <HiLightningBolt />,
      title: 'Fast Delivery',
      description: 'Efficient logistics ensuring timely delivery to your project site.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '9+', label: 'Premium Brands' },
    { number: '1000+', label: 'Products Available' },
    { number: '10+', label: 'Years Experience' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-neutral-black via-neutral-darkgray to-neutral-gray overflow-hidden"
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center text-neutral-white max-w-5xl mx-auto"
          >
            {/* Logo */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={heroInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center mb-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 flex items-center justify-center filter drop-shadow-2xl">
<div className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden flex items-center justify-center bg-neutral-white border-2 border-primary-gold transition-transform duration-300 group-hover:scale-105">
  <img
    src="/sng_logo.png"
    alt="SNG Enterprises Logo"
    className="w-full h-full object-cover"
  />
</div>
                </div>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6 font-heading"
            >
              <span className="text-gradient">SNG ENTERPRISES</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl mb-4 text-neutral-lightgray font-medium"
            >
              Premium Plumbing & Industrial Solutions
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg mb-12 text-neutral-lightgray max-w-3xl mx-auto"
            >
              Your trusted supplier and distributor of high-quality plumbing, piping, and industrial system products. 
              Serving residential, commercial, and industrial clients with excellence.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/products" className="btn-primary">
                Explore Products
              </Link>
              <Link to="/contact" className="btn-secondary !text-neutral-white !border-neutral-white hover:!text-neutral-black">
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-primary-gold rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-primary-gold rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-neutral-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="section-title">
              Building Trust Through Quality
            </h2>
            <p className="section-subtitle mx-auto">
              SNG ENTERPRISES is a leading supplier and distributor committed to delivering premium plumbing, 
              piping, and industrial solutions. We partner with the industry's most trusted brands to ensure 
              our clients receive nothing but the best.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-lightgold rounded-full mb-4">
                  <HiCheckCircle className="text-primary-gold text-3xl" />
                </div>
                <h3 className="text-xl font-bold mb-2">Certified Products</h3>
                <p className="text-neutral-gray">
                  All products meet international quality standards
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-lightgold rounded-full mb-4">
                  <HiStar className="text-primary-gold text-3xl" />
                </div>
                <h3 className="text-xl font-bold mb-2">Premium Brands</h3>
                <p className="text-neutral-gray">
                  Exclusive partnerships with industry leaders
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-lightgold rounded-full mb-4">
                  <HiPhone className="text-primary-gold text-3xl" />
                </div>
                <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
                <p className="text-neutral-gray">
                  Expert assistance whenever you need it
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Brands Section */}
      <section ref={brandsRef} className="py-20 bg-neutral-lightgray">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={brandsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Trusted Brands We Represent</h2>
            <p className="section-subtitle mx-auto">
              We collaborate with the world's leading manufacturers to bring you the finest products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                animate={brandsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-neutral-white p-8 rounded-sm shadow-md hover:shadow-2xl transition-all duration-300 border-t-4 border-primary-gold group hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-center h-16 mb-4">
                  <h3 className="text-xl font-bold text-neutral-black text-center group-hover:text-primary-gold transition-colors duration-300">
                    {brand.name}
                  </h3>
                </div>
                <p className="text-neutral-gray text-center text-sm leading-relaxed">
                  {brand.description}
                </p>
                <div className="mt-4 flex justify-center">
                  <div className="w-12 h-1 bg-primary-lightgold group-hover:bg-primary-gold transition-colors duration-300 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-neutral-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Why Choose SNG ENTERPRISES</h2>
            <p className="section-subtitle mx-auto">
              Commitment to excellence in every aspect of our service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-gold to-primary-darkgold rounded-sm mb-6 text-neutral-white text-4xl group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-neutral-gray">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 bg-gradient-to-br from-neutral-black to-neutral-darkgray text-neutral-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-neutral-lightgray text-sm md:text-base uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-gold to-primary-darkgold rounded-sm p-12 md:p-16 text-center text-neutral-black"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Get in touch with our team for expert consultation and competitive quotes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-neutral-black hover:bg-neutral-darkgray text-neutral-white font-semibold px-10 py-4 rounded-sm transition-all duration-300 inline-block uppercase tracking-wider">
                Contact Us
              </Link>
              <a href="tel:+918126931495" className="border-2 border-neutral-black hover:bg-neutral-black hover:text-neutral-white font-semibold px-10 py-4 rounded-sm transition-all duration-300 inline-block uppercase tracking-wider">
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
