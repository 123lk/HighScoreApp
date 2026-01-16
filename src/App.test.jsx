import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import { vi } from "vitest";

test("should show the main title", () => {
  render(<App />);
  const title = screen.getByText("High Score App");
  expect(title).toBeInTheDocument();
});

test("updates the number of clicks when the play button is clicked", () => {
  render(<App />);
  const button = screen.getByText("Play");
  expect(screen.queryByText("Number of clicks: 0")).toBeInTheDocument();
  fireEvent.click(button);
  expect(screen.queryByText("Number of clicks: 1")).toBeInTheDocument();
});

test("displays an alert if the submit button is clicked without the name being entered", () => {
  render(<App />);
  const button = screen.getByText("Send it!");
  window.alert = vi.fn(); // <-- use vi.fn() instead of jest.fn()
  fireEvent.click(button);
  expect(window.alert).toHaveBeenCalledTimes(1);
});

test("displays an alert if the play button is clicked when the user has clicked 10 times", () => {
  render(<App />);
  const button = screen.getByText("Play");
  window.alert = vi.fn();

  for (let i = 0; i < 11; i++) {
    fireEvent.click(button);
  }

  expect(window.alert).toHaveBeenCalledTimes(1);
});
