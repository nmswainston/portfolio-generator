import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import ProjectDetail from './components/ProjectDetail';
import projectsData from './data/projects.json';
import { Project } from './types/project';

const projects = projectsData as Project[];

function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <>
      <Hero />
      <section id="featured" className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-8 text-center">
            Featured Projects
          </h2>
          <ProjectGrid projects={featuredProjects} featuredOnly={true} />
        </div>
      </section>
    </>
  );
}

function ProjectsPage() {
  return <ProjectGrid projects={projects} />;
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-800 mb-4">404</h1>
                    <p className="text-neutral-600 mb-8">Page not found</p>
                    <a href="/" className="btn-primary">
                      Go Home
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;

