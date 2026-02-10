import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiCheckCircle, HiShieldCheck } from 'react-icons/hi';

const Products = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [brandsRef, brandsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState('all');

  const brands = [
    {
      name: 'Astral Pipes',
      category: 'Piping Solutions',
      description: 'Leading manufacturer of premium quality CPVC, UPVC, and PVC pipes and fittings for plumbing and industrial applications.',
      features: ['CPVC Pipes', 'UPVC Pipes', 'PVC Fittings', 'Water Storage Solutions'],
      color: 'from-blue-500 to-blue-700'
    },
    {
      name: 'Supreme',
      category: 'Plastic Products',
      description: 'Comprehensive range of plastic piping systems, tanks, and bathroom fittings known for durability and innovation.',
      features: ['CPVC Systems', 'SWR Systems', 'Water Tanks', 'Bathroom Fittings'],
      color: 'from-red-500 to-red-700'
    },
    {
      name: 'Jindal Stainless (JSL)',
      category: 'Stainless Steel',
      description: 'Premium stainless steel pipes, tubes, and fittings for industrial and architectural applications.',
      features: ['SS Pipes', 'SS Tubes', 'Industrial Fittings', 'Architectural Products'],
      color: 'from-gray-500 to-gray-700'
    },
    {
      name: 'American Standard',
      category: 'Sanitary Ware',
      description: 'Luxury bathroom fixtures and fittings combining superior design with exceptional functionality.',
      features: ['Toilets', 'Washbasins', 'Faucets', 'Shower Systems'],
      color: 'from-purple-500 to-purple-700'
    },
    {
      name: 'Grundfos',
      category: 'Pump Systems',
      description: 'World-leading pump manufacturer providing energy-efficient solutions for water supply and circulation.',
      features: ['Water Pumps', 'Circulation Pumps', 'Pressure Systems', 'Industrial Pumps'],
      color: 'from-green-500 to-green-700'
    },
    {
      name: 'Zero B',
      category: 'Water Treatment',
      description: 'Advanced water purification and treatment systems ensuring safe, clean water for homes and industries.',
      features: ['Water Purifiers', 'RO Systems', 'Water Softeners', 'Treatment Plants'],
      color: 'from-cyan-500 to-cyan-700'
    },
    {
      name: 'Grohe',
      category: 'Premium Fittings',
      description: 'German-engineered premium faucets, showers, and bathroom accessories setting global standards.',
      features: ['Faucets', 'Shower Systems', 'Kitchen Fittings', 'Bathroom Accessories'],
      color: 'from-indigo-500 to-indigo-700'
    },
    {
      name: 'ACO Systems',
      category: 'Drainage Solutions',
      description: 'Innovative drainage systems for residential, commercial, and industrial applications.',
      features: ['Channel Drains', 'Gully Systems', 'Trench Drains', 'Access Covers'],
      color: 'from-orange-500 to-orange-700'
    },
    {
      name: 'KITEc',
      category: 'Pipe Systems',
      description: 'High-performance multilayer and cross-linked polyethylene pipe systems for modern installations.',
      features: ['PEX Pipes', 'Multilayer Systems', 'Press Fittings', 'Heating Systems'],
      color: 'from-teal-500 to-teal-700'
    },
  ];

  const categories = [
    { id: 'all', name: 'All Brands' },
    { id: 'Piping Solutions', name: 'Piping Solutions' },
    { id: 'Sanitary Ware', name: 'Sanitary Ware' },
    { id: 'Pump Systems', name: 'Pump Systems' },
    { id: 'Water Treatment', name: 'Water Treatment' },
  ];

  const filteredBrands = selectedCategory === 'all' 
    ? brands 
    : brands.filter(brand => brand.category === selectedCategory);

  const productCategories = [
    {
      title: 'Plumbing Systems',
      items: ['CPVC Pipes & Fittings', 'UPVC Drainage Systems', 'PVC Pipes', 'Brass Fittings', 'Valves & Cocks']
    },
    {
      title: 'Sanitary Ware',
      items: ['Toilets & Urinals', 'Washbasins', 'Faucets & Taps', 'Shower Systems', 'Bathroom Accessories']
    },
    {
      title: 'Water Solutions',
      items: ['Water Pumps', 'Storage Tanks', 'Water Purifiers', 'Treatment Systems', 'Pressure Boosters']
    },
    {
      title: 'Industrial Products',
      items: ['Stainless Steel Pipes', 'Industrial Fittings', 'Drainage Systems', 'Fire Fighting Systems', 'Process Piping']
    },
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
              Our <span className="text-gradient">Premium Brands</span>
            </h1>
            <p className="text-xl text-neutral-lightgold">
              Partnering with the world's leading manufacturers to bring you the finest products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-neutral-white sticky top-[72px] z-40 shadow-md">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-primary-gold text-neutral-black shadow-lg'
                    : 'bg-neutral-lightgray text-neutral-gray hover:bg-primary-lightgold'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section ref={brandsRef} className="py-20 bg-neutral-lightgray">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={brandsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Trusted Partner Brands</h2>
            <p className="section-subtitle mx-auto">
              Each brand represents decades of innovation, quality, and industry leadership
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBrands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                animate={brandsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-neutral-white rounded-sm shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Brand Header */}
                <div className={`bg-gradient-to-r ${brand.color} p-6 text-neutral-white`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold">{brand.name}</h3>
                    <HiShieldCheck className="text-3xl opacity-75" />
                  </div>
                  <p className="text-sm opacity-90">{brand.category}</p>
                </div>

                {/* Brand Content */}
                <div className="p-6">
                  <p className="text-neutral-gray mb-6 leading-relaxed">
                    {brand.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-neutral-black mb-3">Key Products:</h4>
                    {brand.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <HiCheckCircle className="text-primary-gold flex-shrink-0" />
                        <span className="text-sm text-neutral-gray">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredBrands.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-gray text-lg">No brands found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-neutral-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Product Categories</h2>
            <p className="section-subtitle mx-auto">
              Comprehensive solutions for all your plumbing and industrial needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-lightgray p-6 rounded-sm hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-4 text-neutral-black border-b-2 border-primary-gold pb-2">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-neutral-gray text-sm">
                      <HiCheckCircle className="text-primary-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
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
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Quality You Can <span className="text-gradient">Trust</span>
            </h2>
            <p className="text-xl text-neutral-lightgray mb-12">
              Every product we supply is backed by manufacturer warranties, quality certifications, 
              and our commitment to excellence. We work only with brands that meet stringent international 
              standards, ensuring you receive products that perform reliably for years to come.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/contact" className="btn-primary">
                Request Product Catalog
              </a>
              <a href="/contact" className="btn-secondary !text-neutral-white !border-neutral-white hover:!text-neutral-black">
                Get a Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
