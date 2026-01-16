# HighScoreApp

## Available Scripts

In the project directory, you can run:

### `npm install`

To install the relevant dependencies needed to run the app.

### `npm run dev`

Runs the app in the development mode.\
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### `npm run test`

Runs the tests.

## Project Brief

Create a React component called HighScoreApp that consists of:

1. A button, which adjusts the users score by a number between -100 and 100 when clicked
2. A display of the current score
3. An input field, labeled 'Name', where the user can type their name
4. A submit button that will make a POST request (to dummy endpoint here) to save their
   score, name, and number of times they clicked to reach that score
   ○ Caveat: the user can only click a maximum of 10 times before submitting their
   score; once they submit their score, the click counter gets reset to 0, and the
   name input field is cleared.
5. Style the page — for inspiration you can visit: cobalt.io.
6. Add messaging to let the user know how many clicks they have left, and if they have
   reached the maximum number of 10 clicks.
7. Add a dummied data fetch, assuming that the API service will send you the proper data
   as an array of objects. The results will NOT be sorted, and can contain from 0+ records.
   ○ Example:
   [{name: "Jane Doe", totalPoints: 157, clicks: 5}, {name: "Lily Allen", totalPoints: 234, clicks: 8}, {name: "John Smith", totalPoints: 390, clicks: 10}]
8. Display a leaderboard table of the top 10 total points scores, showing: name, score, number of clicks, average points per click.
9. Create a real-time update of the table, so that if the person playing achieves a score that puts them in the leaderboard, show their position in the table. However, the data should be validated, so that if the inputs are empty the submit button cannot be clicked, and if the name already appears in the list, it is updated rather than duplicated. They still need to click the “Send it!” button to save their score, and adjust other positions accordingly, knocking the lowest score out of the display.
10. Write a couple tests, and note why you chose to cover these particular areas of code.
