import "bulma/css/bulma.min.css";
import { useEffect, useState } from "react";
import LeaderTable from "./LeaderTable.jsx";
import {
  calculateScore,
  sortLeadersTable,
  updateLeaderboard,
} from "./utils.js";

export default function App() {
  const [name, setName] = useState("");
  const [totalPoints, setTotalPoints] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [leaders, setLeaders] = useState([]);

  // Fetch initial leaderboard
  useEffect(() => {
    fetch("./data.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setLeaders(sortLeadersTable(data.leaders));
      });
  }, []);

  function handlePlayClick() {
    if (clicks === 10) {
      alert("No more clicks available, please submit current score");
      return;
    }

    const points = calculateScore();
    setTotalPoints(totalPoints + points);
    setClicks(clicks + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) {
      alert("Please enter your name to submit your score");
      return;
    }

    const updatedLeaders = updateLeaderboard(
      name,
      totalPoints,
      clicks,
      leaders
    );
    setLeaders(updatedLeaders);

    // Mock POST request
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, totalPoints, clicks }),
    }).then(() => {
      setName("");
      setClicks(0);
      setTotalPoints(0);
    });
  }

  return (
    <div>
      <div className="columns">
        <div className="column is-full has-text-centered mt-5">
          <h1 className="title is-1">High Score App</h1>
          <h2 className="subtitle">Enter your name and click play to begin</h2>
        </div>
      </div>

      <div className="columns is-centered">
        <div className="column"></div>
        <div className="column">
          <div className="columns">
            <div className="column">
              <input
                className="input is-info"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="column">
              <button
                className="button is-fullwidth is-info"
                onClick={handlePlayClick}
              >
                Play
              </button>
            </div>
          </div>

          <div className="column">
            <p data-testid="clicks">Number of clicks: {clicks}</p>
            <progress
              className="progress mt-2 is-info"
              value={clicks}
              max="10"
            ></progress>
          </div>

          <div className="column">
            <p>Current player: {name}</p>
            <p className="current-score">Current score: {totalPoints}</p>
          </div>

          <div className="column">
            <button
              className="button is-fullwidth is-info"
              onClick={handleSubmit}
            >
              Send it!
            </button>
          </div>

          <div className="column">
            <h3 className="title is-3">Leader Table</h3>
            <LeaderTable leaders={leaders} />
          </div>
        </div>
        <div className="column"></div>
      </div>
    </div>
  );
}
