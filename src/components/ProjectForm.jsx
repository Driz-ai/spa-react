// import { useState } from "react";

// export default function ProjectForm({ addProject }) {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   const submit = (e) => {
//     e.preventDefault();
//     addProject({ title, description });
//     setTitle("");
//     setDescription("");
//   };

//   return (
//     <form onSubmit={submit}>
//       <input
//         placeholder="title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <input
//         placeholder="description"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//       />

//       <button>Add</button>
//     </form>
//   );
// }




import { useState } from "react";

export default function ProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description) return;

    addProject({ title, description });

    setTitle("");
    setDescription("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>

      <input
        value={title}
        placeholder="Project title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        value={description}
        placeholder="Project description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}