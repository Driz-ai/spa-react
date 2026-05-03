import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App.jsx";
import { test, expect } from "vitest";

test("search works", () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/title/i), {
    target: { value: "React" },
  });

  fireEvent.change(screen.getByPlaceholderText(/description/i), {
    target: { value: "App" },
  });

  fireEvent.click(screen.getByText(/add/i));

  fireEvent.change(screen.getByPlaceholderText(/search/i), {
    target: { value: "React" },
  });

  expect(screen.getByText("React")).toBeInTheDocument();
});