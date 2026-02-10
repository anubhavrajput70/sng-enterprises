import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiPhone, 
  HiMail, 
  HiLocationMarker, 
  HiGlobe,
  HiUser,
  HiClock,
  HiCheckCircle
} from 'react-icons/hi';

const Contact = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formRef, formInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <HiUser />,
      title: 'Contact Person',
      details: ['Deepak Rajput'],
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: <HiPhone />,
      title: 'Phone Numbers',
      details: ['+91 8126931495', '+91 9718263460'],
      links: ['tel:+918126931495', 'tel:+919718263460'],
      color: 'from-green-500 to-green-700'
    },
    {
      icon: <HiMail />,
      title: 'Email Address',
      details: ['info@sngenterprise.com'],
      links: ['mailto:info@sngenterprise.com'],
      color: 'from-purple-500 to-purple-700'
    },
    {
      icon: <HiGlobe />,
      title: 'Website',
      details: ['www.sngenterprise.com'],
      links: ['https://www.sngenterprise.com'],
      color: 'from-orange-500 to-orange-700'
    },
    {
      icon: <HiLocationMarker />,
      title: 'Office Address',
      details: ['Verma Arcade, Near Hotel Sun Park Inn,', 'GMS Road, Dehradun'],
      color: 'from-red-500 to-red-700'
    },
    {
      icon: <HiClock />,
      title: 'Business Hours',
      details: ['Monday - Saturday: 9:00 AM - 7:00 PM', 'Sunday: Closed'],
      color: 'from-teal-500 to-teal-700'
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
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-neutral-lightgold">
              Let's discuss how we can support your next project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-neutral-lightgray">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-white rounded-sm shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${info.color} p-4 text-neutral-white flex items-center gap-3`}>
                  <div className="text-3xl">{info.icon}</div>
                  <h3 className="font-bold text-lg">{info.title}</h3>
                </div>
                <div className="p-6">
                  {info.details.map((detail, idx) => (
                    info.links && info.links[idx] ? (
                      <a
                        key={idx}
                        href={info.links[idx]}
                        className="block text-neutral-gray hover:text-primary-gold transition-colors mb-1"
                      >
                        {detail}
                      </a>
                    ) : (
                      <p key={idx} className="text-neutral-gray mb-1">
                        {detail}
                      </p>
                    )
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section ref={formRef} className="py-20 bg-neutral-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-neutral-black">
                Send Us a Message
              </h2>
              <p className="text-neutral-gray mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-black mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-lightgray rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-black mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-lightgray rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-black mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-lightgray rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-neutral-black mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-lightgray rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all"
                    placeholder="Your company (optional)"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-black mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-neutral-lightgray rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <HiCheckCircle className="text-xl" />
                      Message Sent Successfully!
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-neutral-black">
                Visit Our Office
              </h2>
              <p className="text-neutral-gray mb-8">
                Located in the heart of Dehradun, our office is easily accessible and equipped to serve you better.
              </p>

              {/* Google Map Embed */}
              <div className="rounded-sm overflow-hidden shadow-lg h-[500px] bg-neutral-lightgray">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.891!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE4JzU5LjQiTiA3OMKwMDEnNTUuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SNG ENTERPRISES Office Location"
                />
              </div>

              {/* Quick Contact Info */}
              <div className="mt-8 bg-primary-lightgold p-6 rounded-sm">
                <h3 className="text-xl font-bold mb-4 text-neutral-black">
                  Need Immediate Assistance?
                </h3>
                <div className="space-y-3">
                  <a 
                    href="tel:+918126931495"
                    className="flex items-center gap-3 text-neutral-black hover:text-primary-darkgold transition-colors"
                  >
                    <HiPhone className="text-2xl" />
                    <div>
                      <p className="font-semibold">Call Us</p>
                      <p className="text-sm">+91 8126931495</p>
                    </div>
                  </a>
                  <a 
                    href="mailto:info@sngenterprise.com"
                    className="flex items-center gap-3 text-neutral-black hover:text-primary-darkgold transition-colors"
                  >
                    <HiMail className="text-2xl" />
                    <div>
                      <p className="font-semibold">Email Us</p>
                      <p className="text-sm">info@sngenterprise.com</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Let's Build Something <span className="text-gradient">Great Together</span>
            </h2>
            <p className="text-xl text-neutral-lightgray mb-8">
              Whether you're a contractor, builder, architect, or project manager, we're here to support 
              your success with quality products and exceptional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+918126931495" className="btn-primary">
                Call +91 8126931495
              </a>
              <a href="/products" className="btn-secondary !text-neutral-white !border-neutral-white hover:!text-neutral-black">
                View Our Products
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
