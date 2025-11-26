import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const SlideInNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isNotificationShown, setIsNotificationShown] = useState(false);

  useEffect(() => {
    // Show notification after 10-15 seconds (random between 10-15)
    const delay = Math.random() * 5000 + 10000; // 10-15 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
      setIsNotificationShown(true);
    }, delay);

    return () => clearTimeout(timer);
  }, []);

  const handleCloseNotification = () => {
    setIsVisible(false);
  };

  const handleShowNotification = () => {
    setIsVisible(true);
  };

  return (
    <>
      {/* Кнопка WhatsApp (всегда видима, если уведомление было показано, расположена авыше кнопки контакта) */}
      {isNotificationShown && (
        <button
          onClick={handleShowNotification}
          className="fixed right-6 bottom-24 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition z-40 flex items-center justify-center"
          aria-label="Открыть сообщение WhatsApp"
          title="WhatsApp"
        >
          <FaWhatsapp size={24} />
        </button>
      )}

      {/* Сообщение (расположено авыше кнопки WhatsApp когда оно видимо) */}
      {isVisible && (
        <div className="fixed bottom-40 right-6 z-50 animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-sm border-l-4 border-amber-700">
            <button
              onClick={handleCloseNotification}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition"
              aria-label="Закрыть"
            >
              <X size={20} />
            </button>

            <div className="pr-6">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                Получите бесплатную консультацию!
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Свяжитесь с нами сегодня и получите бесплатную консультацию для ваших нужд в недвижимости.
              </p>

              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105"
              >
                <FaWhatsapp size={20} />
                Пишите в WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SlideInNotification;
