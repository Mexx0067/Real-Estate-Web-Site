import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-amber-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
            О нас
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Наша миссия</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Наша миссия - определять исключительные услуги недвижимости, которые превышают ожидания наших клиентов. Мы привержены тому, чтобы помочь людям и семьям найти свой идеальный дом, по ставка поддержки бизнеса в нахождении идеальных коммерческих помещений для роста.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Мы верим в строительство долгосрочных отношений, основанных на доверии, прозрачности и посвященности скорости. Каждый клиент уникален, и мы ориентируем наши услуги для удовлетворения их конкретных потребностей и целей.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Наше видение</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Мы боремся стать наиболее надежным и уважаемым агентством недвижимости в регионе, известным своей астотой, инновацией и беспрекословным стремлением к удовлетворенности клиентов.
              </p>
              <p className="text-gray-700 leading-relaxed">
                К этого авю пэтратегические партнерства с внедрение разработчиков и постоянное улучшение наших услуг, мы стремимся установить новые стандарты в индустрии недвижимости.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Наши ценности</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Астота:</strong> Мы ведём бизнес с гнеще честностью и прозрачностью во всех наших делах.</li>
                <li><strong>Отличность:</strong> Мы встремимся к наивысшему качеству в каждом аспекте нашел услуги.</li>
                <li><strong>Ориентация на клиента:</strong> Успех наших клиентов - это наш успех, и мы на виду их нужды.</li>
                <li><strong>Инновация:</strong> Мы внедряем новые технологии и методы для лучшения требюемого клиентов.</li>
                <li><strong>Общение:</strong> Мы привержены поситивному вкладу в развитие обществ эном мы трудимся.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Наш опыт</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                С опытом в индустрии недвижимости более 15 лет, мы успешно завершили сотни переводов и помогли тысячам клиентов достичь своих целей в сфере недвижимости. Наша команда опытных профессионалов повышает в сфере глубокие знания на рынке и экспертизе на всех проектах.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Мы работаем с нетворком надежных разработчиков и партнеров, что гарантирует, что наши клиенты имеют доступ к лучшим домам и возможностям на рынке. Наша репутация говорит сама за себя, и мы гордитесь наотношениями, которым мы формировали с клиентами, разработчиками и партнерами в течение лет.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

