import { motion } from 'motion/react';
import { useState } from 'react';

export default function CTASection() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="cta-section" className="py-24 relative overflow-hidden">
      <img src="/images/cta_background_ai_1783426904547.jpg" alt="CTA Background" className="absolute inset-0 w-full h-full object-cover z-0" />
      <div className="absolute inset-0 bg-[#0B5FFF]/90 z-10" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-20 text-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-display font-bold mb-6 tracking-tight"
        >
          Готовы показать AI в работе
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-blue-100 mb-12"
        >
          Проведем персональную демонстрацию проектов и покажем, как искусственный интеллект может увеличить продажи и сократить издержки вашего дилерского центра.
        </motion.p>
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl text-gray-900 grid md:grid-cols-2 gap-6 text-left shadow-xl"
          onSubmit={handleSubmit}
        >
          <input 
            type="text" 
            placeholder="Имя" 
            required 
            className="w-full p-4 rounded-xl border border-gray-200" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Пожалуйста, введите ваше имя.')}
            onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
          />
          <input 
            type="tel" 
            placeholder="Телефон" 
            required 
            className="w-full p-4 rounded-xl border border-gray-200" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Пожалуйста, введите ваш номер телефона.')}
            onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
          />
          <input 
            type="email" 
            placeholder="E-mail" 
            required 
            className="w-full p-4 rounded-xl border border-gray-200 md:col-span-2" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Пожалуйста, введите ваш адрес электронной почты.')}
            onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
          />
          <button 
            type="submit"
            disabled={status === 'submitting'}
            className="md:col-span-2 bg-[#FF6A00] text-white py-4 rounded-full font-display font-semibold text-lg hover:bg-[#e65f00] transition-colors disabled:opacity-50"
          >
            {status === 'submitting' ? 'Отправка...' : 'Записаться на демонстрацию'}
          </button>
          {status === 'success' && <p className="md:col-span-2 text-green-600 text-center">Спасибо! Мы скоро с вами свяжемся.</p>}
          {status === 'error' && <p className="md:col-span-2 text-red-600 text-center">Произошла ошибка. Попробуйте еще раз.</p>}
        </motion.form>
      </div>
    </section>
  );
}
