import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "3D City Mapping",
      description: "Interactive 3D visualization of urban environments using CesiumJS with real-time CO₂ emission mapping and hotspot identification.",
      icon: "🌍",
      features: [
        "High-resolution 3D city models",
        "Real-time CO₂ emission visualization",
        "Dynamic hotspot detection",
        "Integration with GIS data"
      ]
    },
    {
      title: "CO₂ Intervention Simulation",
      description: "Drag-and-drop green solutions to predict their impact on emission levels before implementation with detailed analytics.",
      icon: "🌱",
      features: [
        "Drag-and-drop interface",
        "Real-time impact prediction",
        "Scenario comparison",
        "Cost-benefit analysis"
      ]
    },
    {
      title: "Urban Planning Analytics",
      description: "Data-driven insights for architects and planners to optimize building designs and city layouts for minimal carbon footprint.",
      icon: "📊",
      features: [
        "Building design optimization",
        "Traffic flow analysis",
        "Energy consumption modeling",
        "Population density mapping"
      ]
    },
    {
      title: "Policy Impact Assessment",
      description: "Evaluate the potential effectiveness of environmental policies before enactment with predictive modeling.",
      icon: "🏛️",
      features: [
        "Policy scenario modeling",
        "Impact prediction",
        "Stakeholder analysis",
        "Compliance tracking"
      ]
    },
    {
      title: "Data Export & Reporting",
      description: "Generate comprehensive reports and export data in multiple formats for stakeholders and regulatory compliance.",
      icon: "📝",
      features: [
        "Customizable reports",
        "Multiple export formats (CSV, PDF, JSON)",
        "Automated reporting",
        "Dashboard sharing"
      ]
    },
    {
      title: "Collaborative Platform",
      description: "Share projects and insights with team members and stakeholders in real-time with version control.",
      icon: "👥",
      features: [
        "Real-time collaboration",
        "Role-based access control",
        "Project versioning",
        "Commenting and feedback"
      ]
    }
  ];

  const subscriptionPlans = [
    {
      title: "Starter",
      price: "$299",
      period: "per month",
      description: "Perfect for small projects and individual researchers",
      features: [
        "Basic CO₂ mapping",
        "Up to 5 projects",
        "Standard analytics",
        "Email support",
        "Data export (CSV, PDF)"
      ],
      cta: "Get Started"
    },
    {
      title: "Professional",
      price: "$799",
      period: "per month",
      description: "Ideal for urban planning firms and medium organizations",
      features: [
        "Advanced CO₂ mapping",
        "Unlimited projects",
        "Premium analytics",
        "Intervention simulation",
        "Priority support",
        "API access",
        "Collaboration tools"
      ],
      cta: "Get Started",
      popular: true
    },
    {
      title: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations and government agencies",
      features: [
        "All Professional features",
        "Custom integrations",
        "Dedicated account manager",
        "API access",
        "24/7 premium support",
        "On-premise deployment",
        "Custom training"
      ],
      cta: "Contact Sales"
    }
  ];

  return (
    <div className="services">
      <section className="services-hero">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive solutions for sustainable urban development
          </motion.p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Transforming Urban Sustainability
          </motion.h2>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featIndex) => (
                    <li key={featIndex}>{feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Subscription Plans
          </motion.h2>
          
          <div className="pricing-grid">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`pricing-card ${plan.popular ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <div className="pricing-header">
                  <h3>{plan.title}</h3>
                  <div className="price">
                    {plan.price}
                    {plan.period && <span>{plan.period}</span>}
                  </div>
                  <p>{plan.description}</p>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((feature, featIndex) => (
                    <li key={featIndex}>{feature}</li>
                  ))}
                </ul>
                <button className={`btn ${plan.popular ? 'primary-btn' : 'secondary-btn'}`}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;