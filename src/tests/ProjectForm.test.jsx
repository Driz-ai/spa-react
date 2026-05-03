// import { render, screen, fireEvent } from "@testing-library/react";
// import App from "../App.jsx";
// import { test, expect } from "vitest";

// test("adds project", () => {
//   render(<App />);

//   fireEvent.change(screen.getByPlaceholderText(/title/i), {
//     target: { value: "Test Project" },
//   });

//   fireEvent.change(screen.getByPlaceholderText(/description/i), {
//     target: { value: "Test Desc" },
//   });

//   fireEvent.click(screen.getByText(/add/i));

//   expect(screen.getByText("Test Project")).toBeInTheDocument();
// });




import { render, screen, fireEvent } from "@testing-library/react";
import ProjectForm from "./ProjectForm";

test("adds a new project", () => {
  const addProject = jest.fn();

  render(<ProjectForm addProject={addProject} />);

  fireEvent.change(screen.getByPlaceholderText("Project title"), {
    target: { value: "Test Project" },
  });

  fireEvent.change(screen.getByPlaceholderText("Project description"), {
    target: { value: "Test Description" },
  });

  fireEvent.click(screen.getByText("Add Project"));

  expect(addProject).toHaveBeenCalled();
});