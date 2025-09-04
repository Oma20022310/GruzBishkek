import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Truck, Users, Calculator, CheckCircle, Phone, MessageCircle } from 'lucide-react';

interface OrderData {
  service: string;
  name: string;
  phone: string;
  fromAddress: string;
  toAddress: string;
  date: string;
  time: string;
  hours: number;
  needLoaders: boolean;
  loadersCount: number;
  comments: string;
  agreed: boolean;
}

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || 'porter';
  
  const [orderData, setOrderData] = useState<OrderData>({
    service: serviceParam,
    name: '',
    phone: '+996 ',
    fromAddress: '',
    toAddress: '',
    date: '',
    time: '',
    hours: 1,
    needLoaders: false,
    loadersCount: 1,
    comments: '',
    agreed: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = {
    porter: { name: 'Портер', price: 700, description: 'Автомобиль с водителем' },
    loaders: { name: 'Услуги грузчиков', price: 400, description: 'Профессиональные грузчики' },
    custom: { name: 'Индивидуальный расчет', price: 0, description: 'Цена договорная' },
    express: { name: 'Экспресс доставка', price: 900, description: 'Срочная доставка' }
  };

  const currentService = services[orderData.service as keyof typeof services];

  const calculateTotal = () => {
    if (orderData.service === 'custom') return 'Договорная';
    if (orderData.service === 'loaders') return `от ${currentService.price} сом`;
    
    let total = currentService.price * orderData.hours;
    if (orderData.needLoaders) {
      total += 400 * orderData.loadersCount * orderData.hours;
    }
    return `${total} сом`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setOrderData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const total = calculateTotal();
    const loadersText = orderData.needLoaders ? `\n👥 Грузчики: ${orderData.loadersCount} чел.` : '';
    
    const message = `🚛 ЗАКАЗ ГРУЗОПЕРЕВОЗКИ

📋 Услуга: ${currentService.name}
👤 Имя: ${orderData.name}
📞 Телефон: ${orderData.phone}

📍 Откуда: ${orderData.fromAddress}
📍 Куда: ${orderData.toAddress}

📅 Дата: ${orderData.date}
⏰ Время: ${orderData.time}
⏱️ Продолжительность: ${orderData.hours} ч.${loadersText}

💰 Стоимость: ${total}

💬 Комментарий: ${orderData.comments || 'Нет'}

Пожалуйста, подтвердите заказ!`;

    window.open(`https://wa.me/996701886591?text=${encodeURIComponent(message)}`, '_blank');
    setIsSubmitted(true);
  };

  // Set minimum date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (!orderData.date) {
      setOrderData(prev => ({ ...prev, date: today }));
    }
  }, []);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-md w-full text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Заказ отправлен!</h2>
          <p className="text-gray-600 mb-8">
            Ваш заказ отправлен в WhatsApp. Наш менеджер свяжется с вами в течение 5 минут для подтверждения.
          </p>
          <div className="space-y-4">
            <Link 
              to="/"
              className="block bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
            >
              Вернуться на главную
            </Link>
            <a 
              href="tel:+996701886591"
              className="block border-2 border-blue-600 text-blue-600 py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors font-semibold"
            >
              Позвонить: +996 701 886 591
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3 text-blue-600 hover:text-blue-700 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-semibold">Назад на главную</span>
            </Link>
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Gruz_Bishkek</h1>
                <p className="text-sm text-gray-500">Оформление заказа</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Оформление заказа</h2>
                <p className="text-gray-600">Заполните форму для расчета стоимости и оформления заказа</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Выберите услугу</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(services).map(([key, service]) => (
                      <label key={key} className="cursor-pointer">
                        <input
                          type="radio"
                          name="service"
                          value={key}
                          checked={orderData.service === key}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                          orderData.service === key 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          <p className="text-sm text-gray-600">{service.description}</p>
                          <p className="text-sm font-semibold text-blue-600 mt-1">
                            {service.price === 0 ? 'Договорная' : `от ${service.price} сом`}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ваше имя *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Введите ваше имя"
                      value={orderData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Номер телефона *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+996 (555) 123-456"
                      value={orderData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Addresses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Откуда забрать *</label>
                    <input
                      type="text"
                      name="fromAddress"
                      placeholder="Адрес загрузки"
                      value={orderData.fromAddress}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Куда доставить *</label>
                    <input
                      type="text"
                      name="toAddress"
                      placeholder="Адрес доставки"
                      value={orderData.toAddress}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Дата *</label>
                    <input
                      type="date"
                      name="date"
                      value={orderData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Время *</label>
                    <input
                      type="time"
                      name="time"
                      value={orderData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      required
                    />
                  </div>
                  {orderData.service !== 'loaders' && orderData.service !== 'custom' && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Часов</label>
                      <input
                        type="number"
                        name="hours"
                        min="1"
                        max="24"
                        value={orderData.hours}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      />
                    </div>
                  )}
                </div>

                {/* Loaders */}
                {orderData.service !== 'loaders' && (
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="flex items-center space-x-3 mb-4">
                      <input
                        type="checkbox"
                        name="needLoaders"
                        id="needLoaders"
                        checked={orderData.needLoaders}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-200"
                      />
                      <label htmlFor="needLoaders" className="font-semibold text-gray-700">
                        Нужны грузчики (+400 сом/час за каждого)
                      </label>
                    </div>
                    {orderData.needLoaders && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Количество грузчиков</label>
                        <select
                          name="loadersCount"
                          value={orderData.loadersCount}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                        >
                          <option value="1">1 грузчик</option>
                          <option value="2">2 грузчика</option>
                          <option value="3">3 грузчика</option>
                          <option value="4">4 грузчика</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {/* Comments */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Комментарий к заказу</label>
                  <textarea
                    name="comments"
                    placeholder="Дополнительная информация о грузе, особые требования..."
                    value={orderData.comments}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300 resize-none"
                  />
                </div>

                {/* Agreement */}
                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl">
                  <input
                    type="checkbox"
                    name="agreed"
                    id="agreed"
                    checked={orderData.agreed}
                    onChange={handleInputChange}
                    className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-200"
                    required
                  />
                  <label htmlFor="agreed" className="text-sm text-gray-700 leading-relaxed">
                    Я согласен на обработку персональных данных и подтверждаю, что ознакомлен с условиями предоставления услуг
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Отправить заказ в WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl sticky top-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Детали заказа</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  {orderData.service === 'porter' && <Truck className="w-5 h-5 text-blue-600" />}
                  {orderData.service === 'loaders' && <Users className="w-5 h-5 text-green-600" />}
                  {orderData.service === 'custom' && <Calculator className="w-5 h-5 text-yellow-600" />}
                  {orderData.service === 'express' && <Truck className="w-5 h-5 text-red-600" />}
                  <div>
                    <p className="font-semibold text-gray-900">{currentService.name}</p>
                    <p className="text-sm text-gray-600">{currentService.description}</p>
                  </div>
                </div>
                
                {orderData.date && orderData.time && (
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-600">Дата и время</p>
                    <p className="font-semibold text-gray-900">{orderData.date} в {orderData.time}</p>
                  </div>
                )}

                {orderData.service !== 'loaders' && orderData.service !== 'custom' && (
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-600">Продолжительность</p>
                    <p className="font-semibold text-gray-900">{orderData.hours} час(ов)</p>
                  </div>
                )}

                {orderData.needLoaders && (
                  <div className="bg-green-50 p-4 rounded-xl">
                    <p className="text-sm text-green-600">Грузчики</p>
                    <p className="font-semibold text-green-700">{orderData.loadersCount} человек</p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-700">Итого:</span>
                  <span className="text-2xl font-bold text-blue-600">{calculateTotal()}</span>
                </div>
                {orderData.service !== 'custom' && orderData.service !== 'loaders' && (
                  <p className="text-sm text-gray-500 mt-2">
                    {currentService.price} сом/час × {orderData.hours} ч.
                    {orderData.needLoaders && ` + ${400 * orderData.loadersCount} сом/час (грузчики)`}
                  </p>
                )}
              </div>

              {/* Quick Contact */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Есть вопросы? Свяжитесь с нами:</p>
                <div className="space-y-3">
                  <a 
                    href="tel:+996701886591"
                    className="flex items-center space-x-3 p-3 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-red-600" />
                    <span className="font-semibold text-red-700">+996 701 886 591</span>
                  </a>
                  <a 
                    href="https://wa.me/996701886591"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-700">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;