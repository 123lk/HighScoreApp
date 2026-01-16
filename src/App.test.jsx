import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// it is important for the main title to be displayed
test("should show the main title", () => {
  render(<App />);
  const title = screen.getByText("High Score App");
  expect(title).toBeInTheDocument();
});

// ensures that the user is aware of their progress within the app
it("updates the number of clicks when the play button is clicked", () => {
  render(<App />);
  const button = screen.getByText("Play");
  expect(screen.queryByText("Number of clicks: 0")).toBeInTheDocument();
  fireEvent.click(button);
  expect(screen.queryByText("Number of clicks: 1")).toBeInTheDocument();
});

// as the submit button will be disabled it is important to test that the user is given feedback
// and informed on how to proceed
it("displays an alert if the submit button is clicked without the name being entered", () => {
  render(<App />);
  const button = screen.getByText("Send it!");
  window.alert = jest.fn();
  fireEvent.click(button);
  expect(window.alert).toHaveBeenCalledTimes(1);
});

// as above, this button will be disabled so it is important to test that the user is given feedback
// and informed on how to proceed
it("displays an alert if the play button is clicked when the user has clicked 10 times", () => {
  render(<App />);
  const button = screen.getByText("Play");
  window.alert = jest.fn();
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  expect(window.alert).toHaveBeenCalledTimes(1);
});
