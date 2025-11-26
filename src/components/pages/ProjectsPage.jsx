import React, { useState } from 'react';
import { developers, projectsByDeveloper, allProjects } from '../../data/developers';
import ContactFormModal from '../ContactFormModal';
import { X } from 'lucide-react';
import SlideshowPDF from '../SlideshowPDF';
import gagarinPhotos from '../../data/gagarinPhotos';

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

  // нет дополнительной функциональности добавления — примеры статичны

  const baseProjects = projectsByDeveloper[selectedDeveloper] || [];

  return (
    <div className="min-h-screen bg-amber-50 pt-16">
      {/* Раздел разработчиков */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4 animate-fade-in">
            Объекты
          </h1>
          <p className="text-center text-xl text-gray-600 mb-12">
            Выберите разработчика для просмотра его проектов
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {developers.map((developer) => (
              <button
                key={developer.id}
                onClick={() => handleDeveloperClick(developer.id)}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 border-2 border-transparent hover:border-amber-700"
              >
                <div className="mb-4 flex justify-center items-center">
                  {typeof developer.logo === 'string' && (developer.logo.endsWith('.jpg') || developer.logo.endsWith('.png')) ? (
                    <img src={developer.logo} alt={`${developer.name} logo`} className="h-16 w-auto object-contain" />
                  ) : (
                    <div className="text-5xl">{developer.logo}</div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {developer.name}
                </h3>
                <p className="text-sm text-gray-600">{developer.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Сетка всех проектов */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Все проекты</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-64 md:h-72 object-contain bg-gray-100"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.address}</p>
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-gray-700">
                    <strong>Этажи:</strong> {project.floors}
                  </span>
                  <span className="text-gray-700">
                    <strong>Сдача:</strong> {project.deliveryYear}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  <strong>Цена:</strong> {project.pricePerSqm} за м²
                </p>
                <button
                  onClick={() => handleContactClick(project.name)}
                  className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800 transition font-semibold"
                >
                  Связаться с нами
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Модальное окно проектов разработчика */}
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
                  {developers.find(d => d.id === selectedDeveloper)?.name} Проекты
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {baseProjects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => handleProjectClick(project)}
                      className="bg-gray-50 rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
                    >
                      {/* Использовать слайдшоу изображений для первого проекта Premium Developers */}
                      {selectedDeveloper === 1 && project.id === baseProjects[0]?.id ? (
                        <div className="mb-4">
                          <SlideshowPDF urls={gagarinPhotos} interval={4000} />
                        </div>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-64 md:h-72 object-contain rounded-lg mb-4 bg-gray-100"
                        />
                      )}

                      <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{project.address}</p>
                      <p className="text-gray-700">
                        <strong>Цена:</strong> {project.pricePerSqm} за м²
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
                  ← Вернуться к проектам
                </button>
                {/* Для первого проекта Premium Developers показать тот же слайдшоу Gagarin в детальном представлении */}
                {selectedDeveloper === 1 && selectedProject.id === baseProjects[0]?.id ? (
                  <div className="mb-6">
                    <SlideshowPDF urls={gagarinPhotos} interval={4000} />
                  </div>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="w-full h-80 md:h-96 object-contain rounded-lg mb-6 bg-gray-100"
                  />
                )}

                {/* Раздел чертежей для первого проекта Premium Developers */}
                {selectedDeveloper === 1 && selectedProject.id === baseProjects[0]?.id && (
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h3 className="font-semibold text-gray-800 mb-3">Чертеж проекта</h3>
                    <iframe
                      src="/blueprints/29 мкр.pdf"
                      title="Project Blueprint"
                      className="w-full h-96 rounded-lg"
                      style={{ border: 'none' }}
                    />
                  </div>
                )}

                <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedProject.name}</h2>
                <p className="text-gray-600 mb-6">{selectedProject.address}</p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Детали проекта</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li><strong>Этажи:</strong> {selectedProject.floors}</li>
                      <li><strong>Год сдачи:</strong> {selectedProject.deliveryYear}</li>
                      <li><strong>Цена за м²:</strong> {selectedProject.pricePerSqm}</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Размеры квартир</h3>
                    <ul className="space-y-2">
                      {selectedProject.apartmentSizes.map((size, idx) => (
                        <li key={idx} className="text-gray-700">{size}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">{selectedProject.description}</p>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Дополнительная информация</h3>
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

                {/* Раздел Google Карт */}
                {selectedProject.location && (
                  <div className="mb-6 bg-white rounded-lg shadow-lg overflow-hidden h-full min-h-[300px]">
                    <h3 className="font-semibold text-gray-800 mb-3 p-4">Местоположение</h3>
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${selectedProject.location.lng}!3d${selectedProject.location.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${selectedProject.location.lat},${selectedProject.location.lng}!5e0!3m2!1sen!2sus!4v1234567890`}
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Project Location"
                    ></iframe>
                  </div>
                )}
                
                <button
                  onClick={() => handleContactClick(selectedProject.name)}
                  className="w-full bg-amber-700 text-white py-3 rounded-lg hover:bg-amber-800 transition font-semibold"
                >
                  Свяжитесь с нами по этому проекту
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

