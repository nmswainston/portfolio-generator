import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard = ({ project, index = 0 }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="card card-hover group cursor-pointer"
    >
      <Link to={`/project/${project.id}`}>
        <div className="relative overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-2 text-white">
              <span className="text-sm font-medium">View Details</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold text-neutral-800 group-hover:text-primary-600 transition-colors">
              {project.title}
            </h3>
            {project.featured && (
              <span className="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">
                Featured
              </span>
            )}
          </div>
          
          <p className="text-neutral-600 mb-4 line-clamp-2">
            {project.shortDescription}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="tech-badge"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="tech-badge">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
          
          <div className="text-sm text-neutral-500">
            {project.category}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;

