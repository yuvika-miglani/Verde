import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    organization: '',
    role: '',
    purpose: ''
  });
  
  const [errors, setErrors] = useState({});
  const [subscriptionPlan, setSubscriptionPlan] = useState('starter');
  const navigate = useNavigate();

  // Email validation function
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Password validation function
  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({...errors, [e.target.name]: ''});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Reset errors
    const newErrors = {};
    
    // Validate required fields
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.organization) newErrors.organization = 'Organization is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (!formData.purpose) newErrors.purpose = 'Purpose is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Handle signup logic here
    console.log('Signup attempted with:', { ...formData, subscriptionPlan });
    // For demo purposes, redirect to dashboard
    navigate('/dashboard');
  };

  const subscriptionPlans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$299/month',
      features: ['Basic CO₂ mapping', 'Up to 5 projects', 'Standard analytics', 'Email support']
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$799/month',
      features: ['Advanced CO₂ mapping', 'Unlimited projects', 'Premium analytics', 'Intervention simulation', 'Priority support'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      features: ['All Professional features', 'Custom integrations', 'Dedicated account manager', 'API access', '24/7 premium support']
    }
  ];

  return (
    <div className="signup">
      <div className="signup-container">
        <motion.div
          className="signup-form"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="form-header">
            <h2>Create Account</h2>
            <p>Join Verde and start transforming urban sustainability</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'error' : ''}
                  required
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'error' : ''}
                  required
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                required
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                  required
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={errors.confirmPassword ? 'error' : ''}
                  required
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="organization">Organization</label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                className={errors.organization ? 'error' : ''}
                required
              />
              {errors.organization && <span className="error-message">{errors.organization}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={errors.role ? 'error' : ''}
                required
              >
                <option value="">Select your role</option>
                <option value="architect">Green Architect</option>
                <option value="planner">Urban Planner</option>
                <option value="engineer">Environmental Engineer</option>
                <option value="policy">Policy Maker</option>
                <option value="researcher">Researcher</option>
                <option value="other">Other</option>
              </select>
              {errors.role && <span className="error-message">{errors.role}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="purpose">Purpose of using Verde</label>
              <textarea
                id="purpose"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                rows="3"
                placeholder="Tell us how you plan to use Verde..."
                className={errors.purpose ? 'error' : ''}
                required
              ></textarea>
              {errors.purpose && <span className="error-message">{errors.purpose}</span>}
            </div>
            
            <div className="subscription-section">
              <h3>Choose Subscription Plan</h3>
              <div className="subscription-options">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`subscription-card ${subscriptionPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
                    onClick={() => setSubscriptionPlan(plan.id)}
                  >
                    {plan.popular && <div className="popular-badge">Most Popular</div>}
                    <h4>{plan.name}</h4>
                    <div className="plan-price">{plan.price}</div>
                    <ul className="plan-features">
                      {plan.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            
            <button type="submit" className="btn primary-btn">Create Account</button>
          </form>
          
          <div className="form-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;