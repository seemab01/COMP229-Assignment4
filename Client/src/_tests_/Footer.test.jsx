// Unit test: checks that the Footer component shows my name
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Footer from "../components/Footer";

test("Footer shows the copyright with my name", () => {
  render(<Footer />);
  expect(screen.getByText(/Seemab Qureshi/i)).toBeInTheDocument();
});
