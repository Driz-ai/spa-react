import { render, screen } from "@testing-library/react";
import App from "../App.jsx";
import { test, expect } from "vitest";

test("renders app", () => {
  render(<App />);
  expect(screen.getByText(/creative/i)).toBeInTheDocument();
});