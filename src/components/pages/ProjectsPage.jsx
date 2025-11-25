import React, { useState } from 'react';
import { developers, projectsByDeveloper, allProjects } from '../../data/developers';
import ContactFormModal from '../ContactFormModal';
import { X } from 'lucide-react';

const ProjectsPage = () => {
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactProjectName, setContactProjectName] = useState('');

  const handleDeveloperClick = (developerId) => {
    setSelectedDeveloper(developerId);
    setSelectedProject(null);
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleContactClick = (projectName) => {
    setContactProjectName(projectName);
    setShowContactForm(true);
  };

  const closeModal = () => {
    setSelectedDeveloper(null);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-amber-50 pt-16">
      {/* Developers Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4 animate-fade-in">
            Объекты
          </h1>
          <p className="text-center text-xl text-gray-600 mb-12">
            Select a developer to view their projects
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {developers.map((developer) => (
              <button
                key={developer.id}
                onClick={() => handleDeveloperClick(developer.id)}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 border-2 border-transparent hover:border-amber-700"
              >
                <div className="text-5xl mb-4">{developer.logo}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {developer.name}
                </h3>
                <p className="text-sm text-gray-600">{developer.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">All Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.address}</p>
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-gray-700">
                    <strong>Floors:</strong> {project.floors}
                  </span>
                  <span className="text-gray-700">
                    <strong>Delivery:</strong> {project.deliveryYear}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  <strong>Price:</strong> {project.pricePerSqm} per m²
                </p>
                <button
                  onClick={() => handleContactClick(project.name)}
                  className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800 transition font-semibold"
                >
                  Contact Us
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Developer Projects Modal */}
      {selectedDeveloper && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-4xl w-full p-6 relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
            
            {!selectedProject ? (
              <>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  {developers.find(d => d.id === selectedDeveloper)?.name} Projects
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {projectsByDeveloper[selectedDeveloper]?.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => handleProjectClick(project)}
                      className="bg-gray-50 rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{project.address}</p>
                      <p className="text-gray-700">
                        <strong>Price:</strong> {project.pricePerSqm} per m²
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-blue-600 hover:text-blue-700 mb-4 flex items-center"
                >
                  ← Back to Projects
                </button>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedProject.name}</h2>
                <p className="text-gray-600 mb-6">{selectedProject.address}</p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Project Details</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li><strong>Floors:</strong> {selectedProject.floors}</li>
                      <li><strong>Delivery Year:</strong> {selectedProject.deliveryYear}</li>
                      <li><strong>Price per m²:</strong> {selectedProject.pricePerSqm}</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Apartment Sizes</h3>
                    <ul className="space-y-2">
                      {selectedProject.apartmentSizes.map((size, idx) => (
                        <li key={idx} className="text-gray-700">{size}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">{selectedProject.description}</p>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Additional Information</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    • {selectedProject.floorPlans}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    • {selectedProject.paymentPlan}
                  </p>
                  <p className="text-sm text-gray-600">
                    • {selectedProject.mortgage}
                  </p>
                </div>
                
                <button
                  onClick={() => handleContactClick(selectedProject.name)}
                  className="w-full bg-amber-700 text-white py-3 rounded-lg hover:bg-amber-800 transition font-semibold"
                >
                  Contact Us About This Project
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <ContactFormModal
        isOpen={showContactForm}
        onClose={() => {
          setShowContactForm(false);
          setContactProjectName('');
        }}
        projectName={contactProjectName}
      />
    </div>
  );
};

export default ProjectsPage;

