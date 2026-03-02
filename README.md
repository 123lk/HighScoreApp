# High Score App - updated

This is a previous project demonstrating:

- React component structure
- State management with `useState`
- Handling user interactions
- Code clarity and approach to problem solving

> Note: The project has not been updated for the latest Node.js / Vite environment,
> so tests and build may fail locally. The code is intended as a sample for review.

## Project Brief

Create a React component called `HighScoreApp` that consists of:

1. A button, which adjusts the user's score by a number between -100 and 100 when clicked
2. A display of the current score
3. An input field, labeled 'Name', for the user to type their name
4. A submit button to save their score, name, and number of clicks to a leaderboard
   - The user can only click a maximum of 10 times before submitting
   - Submitting resets the click counter and clears the name input
5. Messaging to let the user know how many clicks remain
6. A dummy data fetch simulating a leaderboard
7. Display a top-10 leaderboard table with: name, score, clicks, average points per click
8. Real-time updates to the leaderboard when the user achieves a high score
9. Input validation: prevent submitting with empty name and update existing names rather than duplicating
10. A couple of sample tests (not runnable with current Node/Vite setup)

## Available Scripts

In the project directory:

### `npm install`

Install the dependencies.

### `npm run dev`

Run the app in development mode. Open [http://localhost:5173](http://localhost:5173) to view it.

> Tests are included in the original code but are **not currently runnable** due to Node/Vite version conflicts.
