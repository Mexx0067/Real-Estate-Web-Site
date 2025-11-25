import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ContactFormModal from '../ContactFormModal';

const ContactPage = () => {
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <div className="min-h-screen bg-amber-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4 animate-fade-in">
          Контакты
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Get in touch with us through any of these channels
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-amber-100 p-3 rounded-lg mr-4 flex-shrink-0">
                  <MapPin className="text-amber-700" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-gray-800">Office Address</h3>
                  <p className="text-gray-600">
                    123 Business Avenue<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-100 p-3 rounded-lg mr-4 flex-shrink-0">
                  <Phone className="text-amber-700" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-gray-800">Phone Number</h3>
                  <a
                    href="tel:+1234567890"
                    className="text-amber-700 hover:underline text-lg"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-100 p-3 rounded-lg mr-4 flex-shrink-0">
                  <Mail className="text-amber-700" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-gray-800">Email Address</h3>
                  <a
                    href="mailto:info@realestate.com"
                    className="text-amber-700 hover:underline"
                  >
                    info@realestate.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4 flex-shrink-0">
                    <FaWhatsapp className="text-green-600" size={24} />
                  </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-gray-800">WhatsApp</h3>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline text-lg"
                  >
                    +1 (234) 567-890
                  </a>
                  <p className="text-sm text-gray-500 mt-1">Click to chat on WhatsApp</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-100 p-3 rounded-lg mr-4 flex-shrink-0">
                  <Clock className="text-amber-700" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-gray-800">Working Hours</h3>
                  <p className="text-gray-600">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowContactForm(true)}
              className="mt-8 w-full bg-amber-700 text-white py-3 rounded-lg hover:bg-amber-800 transition font-semibold"
            >
              Send Us a Message
            </button>
          </div>

          {/* Google Maps */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full min-h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841321915747!2d-73.98811768459398!3d40.74844097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Quick Contact Form</h2>
          <p className="text-gray-600 mb-6">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setShowContactForm(true)}
            className="bg-amber-700 text-white px-8 py-3 rounded-lg hover:bg-amber-800 transition font-semibold"
          >
            Open Contact Form
          </button>
        </div>
      </div>

      <ContactFormModal
        isOpen={showContactForm}
        onClose={() => setShowContactForm(false)}
      />
    </div>
  );
};

export default ContactPage;

