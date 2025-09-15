
import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import Animation from './Animation';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-bidbridgeHighlight/5 blur-3xl"></div>
      <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-bidbridgeHighlight/5 blur-3xl"></div>
      
      <div className="container mx-auto relative">
        <div className="text-center mb-16">
          <p className="inline-block px-3 py-1 text-sm font-medium text-bidbridgeHighlight bg-bidbridgeHighlight/10 rounded-full mb-4 animate-on-scroll opacity-0">
            Get In Touch
          </p>
          <h2 className="section-title animate-on-scroll opacity-0" style={{ animationDelay: '100ms' }}>
            Ready to Start Winning?
          </h2>
          <p className="section-subtitle animate-on-scroll opacity-0" style={{ animationDelay: '200ms' }}>
            Connect with our team to discuss how we can help your business succeed in procurement
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-on-scroll opacity-0" style={{ animationDelay: '300ms' }}>
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold text-bidbridgeBlue mb-6">Send us a message</h3>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-bidbridgeNavy mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="John Doe"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-bidbridgeHighlight focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-bidbridgeNavy mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@example.com"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-bidbridgeHighlight focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-bidbridgeNavy mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    placeholder="Your Company"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-bidbridgeHighlight focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-bidbridgeNavy mb-1">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your procurement needs..."
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-bidbridgeHighlight focus:border-transparent"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="primary-button w-full flex items-center justify-center gap-2"
                >
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
          
          <div className="space-y-8 animate-on-scroll opacity-0" style={{ animationDelay: '400ms' }}>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-bidbridgeBlue mb-4">Contact Information</h3>
              <p className="text-gray-600 mb-6">
                Have questions or ready to get started? Reach out to our team.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-bidbridgeHighlight/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-bidbridgeHighlight" />
                  </div>
                  <div>
                    <p className="text-gray-600">Call Us</p>
                    <p className="font-medium text-bidbridgeNavy">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-bidbridgeHighlight/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-bidbridgeHighlight" />
                  </div>
                  <div>
                    <p className="text-gray-600">Email Us</p>
                    <p className="font-medium text-bidbridgeNavy">contact@bidbridge.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-bidbridgeHighlight/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-bidbridgeHighlight" />
                  </div>
                  <div>
                    <p className="text-gray-600">Visit Us</p>
                    <p className="font-medium text-bidbridgeNavy">1234 Procurement Ave, Suite 500<br />Business District, CA 90210</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center md:justify-start">
              <Animation variant="thinking" className="w-48 h-48" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
