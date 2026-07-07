/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import ProcessSection from './components/ProcessSection';
import CTASection from './components/CTASection';
import { projects } from './data/projects';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      {projects.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}
      <ProcessSection />
      <CTASection />
    </div>
  );
}

