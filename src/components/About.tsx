import React from 'react';
import { CheckCircle, Users, Award, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">О компании Gruz_Bishkek</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Профессиональная транспортная компания, специализирующаяся на качественных грузоперевозках по Бишкеку и всему Кыргызстану
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 md:mb-20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Почему выбирают нас?</h3>
            <p className="text-base md:text-lg text-gray-700 mb-4 md:mb-6 leading-relaxed">
              Gruz_Bishkek — это команда профессионалов, которая понимает важность каждого груза для наших клиентов. 
              Мы работаем с 2020 года и за это время успешно выполнили тысячи заказов, от небольших переездов до крупных коммерческих перевозок.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Наша философия проста: каждый клиент уникален, каждый груз важен. Мы предлагаем не просто транспортные услуги, 
              а комплексные решения для ваших логистических задач. Современный автопарк, опытные водители и грузчики, 
              работа 24/7 — всё это делает нас надёжным партнёром для вашего бизнеса и личных потребностей.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mt-8 lg:mt-0">
            <img 
              src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Наша команда" 
              className="w-full rounded-xl"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-blue-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">3000+</h4>
            <p className="text-sm md:text-base text-gray-600">Довольных клиентов</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-green-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">5 лет</h4>
            <p className="text-sm md:text-base text-gray-600">Опыта работы</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-yellow-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 md:w-8 md:h-8 text-yellow-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">24/7</h4>
            <p className="text-sm md:text-base text-gray-600">Работаем круглосуточно</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-purple-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">15</h4>
            <p className="text-sm md:text-base text-gray-600">Автомобилей в парке</p>
          </div>
        </div>

        {/* Additional company info */}
        <div className="mt-16 md:mt-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl md:rounded-3xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Наши принципы работы</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Пунктуальность</h4>
                    <p className="text-blue-100">Приезжаем точно в назначенное время</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Безопасность</h4>
                    <p className="text-blue-100">Полная сохранность вашего груза</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Честность</h4>
                    <p className="text-blue-100">Прозрачные цены без скрытых доплат</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <h4 className="text-xl md:text-2xl font-bold mb-4">Готовы начать работу?</h4>
              <p className="text-blue-100 mb-6">Свяжитесь с нами любым удобным способом</p>
              <button 
                onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Хочу заказать грузоперевозку', '_blank')}
                className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Заказать сейчас
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;