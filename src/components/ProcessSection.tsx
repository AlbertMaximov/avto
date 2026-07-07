import { motion } from 'motion/react';

const steps = [
  { 
    number: '01', 
    title: 'Аналитика и стратегия', 
    duration: '1-2 недели', 
    description: 'Погружаемся в бизнес-процессы, определяем участки, которые решит ИИ. Формируем техническое задание, подбираем оптимальные модели (LLM, CV и др.) и утверждаем архитектуру.' 
  },
  { 
    number: '02', 
    title: 'Прототипирование (MVP)', 
    duration: '1-2 недели', 
    description: 'Создаем базовую версию системы для проверки гипотез. Обучаем или дообучаем (fine-tuning) модели на ваших данных, настраиваем промпты и базовый интерфейс.' 
  },
  { 
    number: '03', 
    title: 'Разработка и интеграция', 
    duration: '2-4 недели', 
    description: 'Полноценная разработка продукта. Интегрируем ИИ-ядро с вашими текущими CRM/ERP системами, настраиваем безопасность данных и масштабируемую инфраструктуру (MLOps).' 
  },
  { 
    number: '04', 
    title: 'Тестирование и запуск', 
    duration: '1-2 недели', 
    description: 'Нагрузочное тестирование, проверка безопасности (red teaming) и устранение галлюцинаций моделей. Плавный релиз и обучение вашей команды работе с новой системой.' 
  }
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">ПРОЦЕСС РАЗРАБОТКИ</h2>
          <p className="text-xl text-gray-600 max-w-2xl">Прозрачный процесс, предсказуемые сроки и фиксированный бюджет для вашего спокойствия.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Средний бюджет</p>
            <p className="text-3xl font-bold text-[#0B5FFF]">от 100 000 до 300 000 ₽</p>
            <p className="text-gray-600 mt-2">Зависит от сложности ИИ-моделей и интеграций</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Сроки реализации</p>
            <p className="text-3xl font-bold text-[#0B5FFF]">1 — 3 месяца</p>
            <p className="text-gray-600 mt-2">От первой встречи до запуска MVP</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="text-4xl font-bold text-gray-200 mb-4">{step.number}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm font-semibold text-[#0B5FFF] mb-4">{step.duration}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
