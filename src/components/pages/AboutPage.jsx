import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-amber-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
            About Us
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our mission is to provide exceptional real estate services that exceed our clients' 
                expectations. We are committed to helping individuals and families find their perfect 
                home, while supporting businesses in finding the ideal commercial spaces for their growth.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We believe in building long-term relationships based on trust, transparency, and 
                dedication to excellence. Every client is unique, and we tailor our services to 
                meet their specific needs and goals.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We envision becoming the most trusted and respected real estate agency in the region, 
                known for our integrity, innovation, and unwavering commitment to client satisfaction.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Through strategic partnerships with leading developers and continuous improvement of 
                our services, we aim to set new standards in the real estate industry.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Integrity:</strong> We conduct business with honesty and transparency in all our dealings.</li>
                <li><strong>Excellence:</strong> We strive for the highest quality in every aspect of our service.</li>
                <li><strong>Client Focus:</strong> Our clients' success is our success, and we put their needs first.</li>
                <li><strong>Innovation:</strong> We embrace new technologies and methods to better serve our clients.</li>
                <li><strong>Community:</strong> We are committed to contributing positively to the communities we serve.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Experience</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                With over 15 years of experience in the real estate industry, we have successfully 
                completed hundreds of transactions and helped thousands of clients achieve their 
                real estate goals. Our team of experienced professionals brings deep market knowledge 
                and expertise to every project.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We work with a network of trusted developers and partners, ensuring that our clients 
                have access to the best properties and opportunities in the market. Our track record 
                speaks for itself, and we are proud of the relationships we've built with clients, 
                developers, and partners over the years.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

