import { motion } from 'motion/react';

export default function CTASection() {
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
        >
          <input type="text" placeholder="Имя" className="w-full p-4 rounded-xl border border-gray-200" />
          <input type="tel" placeholder="Телефон" className="w-full p-4 rounded-xl border border-gray-200" />
          <input type="email" placeholder="E-mail" className="w-full p-4 rounded-xl border border-gray-200" />
          <textarea placeholder="Комментарий" className="w-full p-4 rounded-xl border border-gray-200 md:col-span-2" rows={3}></textarea>
          <button className="md:col-span-2 bg-[#FF6A00] text-white py-4 rounded-full font-display font-semibold text-lg hover:bg-[#e65f00] transition-colors">
            Записаться на демонстрацию
          </button>
        </motion.form>
      </div>
    </section>
  );
}
