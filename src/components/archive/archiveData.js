import projects from '../../data/projectsData';

export const designProjects = projects.filter((project) => project.category !== 'Research');
export const categories = ['All', 'Architecture', 'Urban Design', 'Professional Work'];

export const projectNumber = (project) =>
  String(designProjects.findIndex((item) => item.slug === project.slug) + 1).padStart(2, '0');

export const categoryLabel = (category) => category === 'Professional Work' ? 'Practice' : category;
