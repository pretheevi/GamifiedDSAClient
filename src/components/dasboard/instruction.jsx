import { useState } from "react";

function Instruction({ problemTouchedCount, setProblemTouchedCount }) {
  const [hide, setHide] = useState(false);
  return (
    <div className={`instruction-container${hide ? " d-none" : ""}`}>
      <div className="instruction">
        <div className="instruction-header">
          <div>
            <h2>Welcome!</h2>
            <p>
              Start your DSA practice journey with these easy steps. Track your progress and make learning more effective!
            </p>
          </div>
          <button className="close-btn" onClick={() => setHide(true)} title="Close">&times;</button>
        </div>
        <ol className="instruction-list">
          <li>Select a problem to solve. Be sure to pause the timer before switching to a new problem.</li>
          <li>
            When you click a problem link, the timer starts automatically. Stop the timer as soon as you finish solving on Leetcode.
          </li>
          <li>
            Mark the problem as solved by clicking <strong>In Progress</strong> when you’re done.
          </li>
          <li>
            Use the filter section to refine problems by type or keywords. Click <strong>Reset</strong> to clear filters.
          </li>
          <li>
            Visit your <strong>Profile</strong> anytime to view and analyze your performance chart.
          </li>
        </ol>
      </div>
    </div>
  );
}

export default Instruction;
