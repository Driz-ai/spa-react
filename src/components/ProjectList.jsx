// import ProjectCard from "./ProjectCard";

// export default function ProjectList({ projects = [] }) {
//   return (
//     <div className="project-list">
//       {projects.length === 0 ? (
//         <p>No projects yet</p>
//       ) : (
//         projects.map((project) => (
//           <ProjectCard key={project.id} project={project} />
//         ))
//       )}
//     </div>
//   );
// }


import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  return (
    <div className="grid">
      {projects.length > 0 ? (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <p>No projects found.</p>
      )}
    </div>
  );
}