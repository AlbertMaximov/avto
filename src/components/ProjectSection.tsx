import { motion } from 'motion/react';
import { Project } from '../types';
import { Check } from 'lucide-react';

interface ProjectSectionProps {
  project: Project;
}

export default function ProjectSection({ project }: ProjectSectionProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
              {project.title}
            </h2>
            <p className="text-xl text-gray-600 mb-8">{project.description}</p>
            <ul className="space-y-4 mb-10">
              {project.advantages.map((adv, index) => (
                <li key={index} className="flex items-start text-gray-700">
                  <Check className="w-6 h-6 text-[#0B5FFF] mr-3 mt-0.5 flex-shrink-0" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
            <a
              href="#cta-section"
              className="inline-flex items-center text-[#0B5FFF] hover:text-[#094cc4] font-semibold transition-colors"
            >
              Записаться на демонстрацию →
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl overflow-hidden aspect-square shadow-2xl"
          >
            <img src={project.imagePath} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-10">Измеримый эффект</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {project.measuredEffects.map((effect, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{effect.icon}</div>
                <h4 className="text-xl font-display font-semibold text-gray-900 mb-2">{effect.title}</h4>
                <p className="text-gray-600">{effect.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
