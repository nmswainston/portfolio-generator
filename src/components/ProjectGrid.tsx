import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { Project } from '../types/project';

interface ProjectGridProps {
  projects: Project[];
  featuredOnly?: boolean;
}

const ProjectGrid = ({ projects, featuredOnly = false }: ProjectGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects = featuredOnly
    ? projects.filter((p) => p.featured)
    : projects;

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const displayProjects =
    selectedCategory === 'All'
      ? filteredProjects
      : filteredProjects.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {!featuredOnly && (
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6 text-center">
              All Projects
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {displayProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {displayProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-neutral-500 text-lg">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectGrid;

