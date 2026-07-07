import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Hero() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-gray-900 mb-8 tracking-tight">
            AI-проекты для <span className="text-[#0B5FFF]">автодилеров</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Разрабатываем проекты и внедряем искусственный интеллект.
            Внедряем ИИ в продажи, сервис и клиентскую поддержку.
            Сокращаем затраты, повышаем качество обслуживания и увеличиваем продажи.
          </p>
          <ul className="space-y-4 mb-10">
            {['AI-контроль качества звонков', 'AI-продавец автомобилей 24/7', 'AI-помощник по подбору автомобиля', 'AI-ассистент сервисного отдела'].map((item, i) => (
              <li key={i} className="flex items-center text-gray-800 font-medium">
                <Check className="w-6 h-6 text-[#FF6A00] mr-3" />
                {item}
              </li>
            ))}
          </ul>
          <motion.a
            href="#cta-section"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-[#0B5FFF] text-white px-10 py-4 rounded-full font-display font-semibold text-lg hover:bg-[#094cc4] transition-colors"
          >
            Записаться на демонстрацию
          </motion.a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-3xl overflow-hidden aspect-square shadow-2xl"
        >
          <img src="/images/hero_ai_dealership_1783426890849.jpg" alt="AI in dealership" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
