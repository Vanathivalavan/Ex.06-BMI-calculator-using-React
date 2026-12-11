<img width="1920" height="1080" alt="スクリーンショット 2026-12-11 202243" src="https://github.com/user-attachments/assets/3545977c-9730-45f6-99fa-80c8cfb300d6" /># Ex.06-BMI-calculator-using-React
## Date: 08.12.2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

## App.jsx

```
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
          Created by: <b>Thirulochana S</b>
        </p>

        <p>
          Register No: <b>212225040472</b>
        </p>
      </footer>

    </div>
  );
}

export default App;

```

## App.css

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Poppins", serif;
  min-height: 100vh;
  background: linear-gradient(
    135deg,
    #eadcff,
    #f6e8ff,
    #dff4ff,
    #ffe4f1
  );
}

.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 45px 20px;
}

/* Main Card */
.card {
  width: 450px;
  max-width: 100%;
  padding: 35px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 28px;
  border: 2px solid #eadcff;
  box-shadow: 0 20px 45px rgba(126, 87, 194, 0.2);
}

/* Heading */
h1 {
  text-align: center;
  font-size: 38px;
  color: #7651b8;
  margin-bottom: 8px;
}

.subtitle {
  text-align: center;
  color: #9b7bc8;
  font-size: 16px;
  margin-bottom: 30px;
}

/* Input Section */
.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  color: #68459f;
  font-weight: bold;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #ddc9f7;
  border-radius: 14px;
  background: #fbf8ff;
  color: #4b3570;
  font-size: 16px;
  outline: none;
  transition: 0.3s;
}

.input-group input:focus {
  border-color: #a77bd4;
  box-shadow: 0 0 10px rgba(167, 123, 212, 0.25);
}

/* Buttons */
.buttons {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

button {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #a78bfa, #c084fc);
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(139, 92, 246, 0.25);
}

button.reset {
  background: linear-gradient(135deg, #f9a8d4, #fbcfe8);
  color: #7c3f68;
}

button.reset:hover {
  background: linear-gradient(135deg, #f472b6, #f9a8d4);
  color: white;
}

/* Result */
.result {
  text-align: center;
  margin-top: 25px;
  padding: 24px;
  border-radius: 20px;
  background: linear-gradient(
    135deg,
    #f3e8ff,
    #ede9fe,
    #e0f2fe
  );
  border: 2px solid #e9d5ff;
}

.result h2 {
  color: #7651b8;
  margin-bottom: 8px;
}

.bmi-value {
  font-size: 48px;
  font-weight: bold;
  color: #8b5cf6;
}

.category {
  font-size: 20px;
  font-weight: bold;
  color: #ec6fae;
  margin-top: 5px;
}

/* BMI Information */
.info {
  margin-top: 25px;
  padding: 20px;
  background: linear-gradient(
    135deg,
    #fff7ed,
    #fef3c7,
    #fce7f3
  );
  border-radius: 18px;
  border: 2px solid #fde68a;
}

.info h3 {
  color: #a16207;
  margin-bottom: 12px;
}

.info p {
  color: #795548;
  margin: 8px 0;
  font-size: 14px;
}

/* Footer */
footer {
  width: 450px;
  max-width: 100%;
  margin-top: 25px;
  padding: 18px;
  text-align: center;
  background: linear-gradient(
    135deg,
    #8b5cf6,
    #a855f7,
    #ec4899
  );
  color: white;
  border-radius: 18px;
  box-shadow: 0 12px 25px rgba(126, 87, 194, 0.2);
}

footer p {
  margin: 5px;
}

/* Responsive */
@media (max-width: 500px) {
  .page {
    padding: 25px 15px;
  }

  .card {
    padding: 25px 20px;
  }

  h1 {
    font-size: 30px;
  }

  .buttons {
    flex-direction: column;
  }
}

```


## OUTPUT

<img width="1920" height="1080" alt="bmi1" src="https://github.com/user-attachments/assets/88e80279-f97a-44c9-ac70-2693bb0039c7" />


![Uploading bmi2.png…]()


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
