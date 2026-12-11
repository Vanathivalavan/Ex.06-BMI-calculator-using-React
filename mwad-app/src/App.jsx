import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (height <= 0 || weight <= 0) {
      setBmi(null);
      setCategory("Please enter valid values");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);

    setBmi(bmiValue.toFixed(1));

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal Weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="page">

      <div className="card">

        <h1>BMI Calculator</h1>

        <p className="subtitle">
          Calculate your Body Mass Index
        </p>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="buttons">
          <button onClick={calculateBMI}>
            Calculate BMI
          </button>

          <button className="reset" onClick={resetCalculator}>
            Reset
          </button>
        </div>

        {bmi && (
          <div className="result">
            <h2>Your BMI</h2>

            <div className="bmi-value">
              {bmi}
            </div>

            <p className="category">
              {category}
            </p>
          </div>
        )}

        <div className="info">
          <h3>BMI Categories</h3>

          <p>Below 18.5 – Underweight</p>
          <p>18.5 – 24.9 – Normal Weight</p>
          <p>25 – 29.9 – Overweight</p>
          <p>30 and above – Obese</p>
        </div>

      </div>

      <footer>
        <p>
          Created by: <b>Vanathi T</b>
        </p>

        <p>
          Register No: <b>212225040480</b>
        </p>
      </footer>

    </div>
  );
}

export default App;