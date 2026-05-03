// export default function SearchBar({ searchTerm, setSearchTerm }) {
//   return (
//     <input
//       placeholder="Search projects"
//       value={searchTerm}
//       onChange={(e) => setSearchTerm(e.target.value)}
//     />
//   );
// }



export default function SearchBar({ setSearchTerm }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search projects..."
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}