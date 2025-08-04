import React, { useState } from 'react';
import { CheckCircle, Users, Award, Briefcase, Star, Mail, Phone, MapPin } from 'lucide-react';
import './App.css';
import heroProfessionals from './assets/images/hero-professionals.jpg';
import diversityTeam from './assets/images/diversity-team.jpg';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    source: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert('Thank you for your interest! We will contact you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          source: ''
        });
      } else {
        alert(data.error || 'An error occurred. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    }
  };

  const scrollToForm = () => {
    document.getElementById('enroll-form').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="mb-6">
                <span className="text-gold text-lg font-semibold tracking-wide">CHEVWELL CONSULTING PRESENTS</span>
                <h1 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">
                  License to Work™
                </h1>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                Transform Your Career Readiness Today
              </h2>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                A 6-month hybrid programme that gives fresh graduates a career edge through practical training, coaching, and real-world exposure.
              </p>
              <button 
                onClick={scrollToForm}
                className="bg-gold hover:bg-yellow-500 text-navy font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Enroll Now
              </button>
            </div>
            <div className="relative">
              <img 
                src={heroProfessionals} 
                alt="Young professionals in a meeting" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold text-navy p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">6 Months</div>
                <div className="text-sm">Career Transformation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Programme */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-navy mb-8">About the Programme</h2>
          <p className="text-xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            License to Work™ is a transformational career readiness programme designed for ambitious graduates and early-career professionals. Through practical training, coaching, and real-world exposure, we bridge the gap between school and workplace success.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover-lift">
              <div className="bg-navy text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Critical Skills</h3>
              <p className="text-gray-600">Master essential workplace competencies that employers demand in today's competitive market.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg hover-lift">
              <div className="bg-gold text-navy w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Workplace Confidence</h3>
              <p className="text-gray-600">Build the confidence and professional presence needed to excel in any work environment.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg hover-lift">
              <div className="bg-navy text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Career Advantage</h3>
              <p className="text-gray-600">Gain a competitive edge that sets you apart from other candidates in the job market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Structure */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-navy text-center mb-16">Program Structure</h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-navy text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3M
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">Virtual + In-Person Sessions</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive training combining online learning flexibility with hands-on in-person workshops and networking opportunities.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gold text-navy w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3M
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">Internship with Partners</h3>
              <p className="text-gray-600 leading-relaxed">
                Real-world experience with our network of partner organizations, giving you practical exposure to professional environments.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-navy text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">Certificate + Advantage</h3>
              <p className="text-gray-600 leading-relaxed">
                Earn a recognized certificate and gain the employability advantage that makes you stand out to potential employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-navy text-center mb-16">Who Should Join?</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={diversityTeam} 
                alt="Diverse team of young professionals" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold text-navy w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">Fresh Graduates</h3>
                    <p className="text-gray-600">Recent university graduates looking to transition smoothly into the professional world.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gold text-navy w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">NYSC Members</h3>
                    <p className="text-gray-600">Corps members seeking to maximize their service year and prepare for career success.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gold text-navy w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">Early Professionals</h3>
                    <p className="text-gray-600">Professionals with 0-3 years of experience looking to accelerate their career growth.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="section-padding bg-navy text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16">Why Join License to Work™?</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <Briefcase size={48} className="text-gold mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Future-proof Your Career</h3>
              <p className="text-blue-100">Stay ahead of industry trends and develop skills that remain relevant in an evolving job market.</p>
            </div>
            
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <Users size={48} className="text-gold mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Gain Real-world Experience</h3>
              <p className="text-blue-100">Work with actual companies and projects, building a portfolio that demonstrates your capabilities.</p>
            </div>
            
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <Star size={48} className="text-gold mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Stand Out in Applications</h3>
              <p className="text-blue-100">Differentiate yourself from other candidates with proven skills and professional experience.</p>
            </div>
          </div>
          
          <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">What Our Participants Say</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <blockquote className="text-left">
                <p className="text-blue-100 mb-4 italic">"License to Work™ transformed my confidence and gave me the practical skills I needed to land my dream job. The internship experience was invaluable."</p>
                <footer className="text-gold font-semibold">- Sarah O., Marketing Graduate</footer>
              </blockquote>
              
              <blockquote className="text-left">
                <p className="text-blue-100 mb-4 italic">"Unlike other platforms, this program is specifically designed for fresh graduates. The personalized approach made all the difference in my career journey."</p>
                <footer className="text-gold font-semibold">- Michael A., Engineering Graduate</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Enroll Form */}
      <section id="enroll-form" className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Ready to Transform Your Career?</h2>
            <p className="text-xl text-gray-600">Join License to Work™ and take the first step towards professional success.</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div>
                  <label htmlFor="source" className="block text-sm font-medium text-gray-700 mb-2">
                    How did you hear about us?
                  </label>
                  <select
                    id="source"
                    name="source"
                    value={formData.source}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                  >
                    <option value="">Select an option</option>
                    <option value="social-media">Social Media</option>
                    <option value="friend-referral">Friend Referral</option>
                    <option value="university">University/School</option>
                    <option value="online-search">Online Search</option>
                    <option value="advertisement">Advertisement</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-navy hover:bg-blue-800 text-white font-bold py-4 px-12 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Get Started
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gold mb-4">License to Work™</h3>
              <p className="text-blue-100 mb-4">
                Empowering the next generation of professionals with the skills and confidence needed for career success.
              </p>
              <p className="text-sm text-blue-200">
                A Chevwell Consulting Programme
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-gold" />
                  <a href="mailto:chihenryudeh@gmail.com" className="text-blue-100 hover:text-white transition-colors">
                    chihenryudeh@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-gold" />
                  <a href="tel:+2347065327321" className="text-blue-100 hover:text-white transition-colors">
                    +234 706 532 7321
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Program Highlights</h4>
              <ul className="space-y-2 text-blue-100">
                <li>• 6-month hybrid program</li>
                <li>• Real-world internships</li>
                <li>• Professional certification</li>
                <li>• Career readiness training</li>
                <li>• Industry partnerships</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-blue-800 mt-8 pt-8 text-center">
            <p className="text-blue-200">
              © 2024 Chevwell Consulting. All rights reserved. License to Work™ is a trademark of Chevwell Consulting.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

