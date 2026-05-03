// import Header from "./components/Header";
// import SearchBar from "./components/SearchBar";
// import ProjectForm from "./components/ProjectForm";
// import ProjectList from "./components/ProjectList";
// // import ProjectCard from "./ProjectCard";
// import Footer from "./components/Footer";

// export default function App() {
//   return (
//     <div>
//       <h1>STEP 1 WORKS</h1>
//       <Header />
//     </div>
//   );
// }






import { useState } from "react";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import "./index.css";

export default function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Brand Identity Design",
      description: "Logo and branding for a fintech startup",
    },
    {
      id: 2,
      title: "E-commerce Website",
      description: "Fully responsive online store",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([
      ...projects,
      { ...project, id: Date.now() }
    ]);
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />

      <div className="container">
        <SearchBar setSearchTerm={setSearchTerm} />

        <ProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  );
}