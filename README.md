# Ex.06 Design of a Standard Calculator
## Date:8.12.26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
<html>
<head>
    <title>Calculator</title>
    <link rel="stylesheet" href="calc.css">
    <script src="cacl.js" defer></script>
</head>
<body>
    <h2>Rakshana A - 26005835</h2>
    <div class="calculator">
        <input type="text" id="display" disabled>
        <div class="buttons">
        
            <button onclick="appendValue('9')">9</button>
            <button onclick="appendValue('8')">8</button>
            <button onclick="appendValue('7')">7</button>
            <button onclick="appendValue('*')">X</button>

            <button onclick="appendValue('6')">6</button>
            <button onclick="appendValue('5')">5</button>
            <button onclick="appendValue('4')">4</button>
            <button onclick="appendValue('-')">-</button>

            <button onclick="appendValue('3')">3</button>
            <button onclick="appendValue('2')">2</button>
            <button onclick="appendValue('1')">1</button>
            <button onclick="appendValue('+')">+</button>
            <button onclick="appendValue('%')">%</button>
            <button onclick="appendValue('/')">/</button>
            <button onclick="appendValue('0')">0</button>
            <button onclick="appendValue('.')">.</button>
            <button onclick="clearDisplay()">C</button>
            <button onclick="deleteLast()">DEL</button>
            <button class="equal" onclick="calculate()">=</button>
        </div>
    </div>
</body>
</html>

calc.js
function appendValue(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = "";
}

function deleteLast() {
    let d = document.getElementById('display');
    d.value = d.value.slice(0, -1);
}

function calculate() {
    document.getElementById('display').value =
    eval(document.getElementById('display').value);
}
let display = document.getElementById('display');

calc.css
body {
    background-color: lavender;
    text-align: center;
    font-family: Arial;
}

h2 {
    color: purple;
    font-size: 30px;
}

.calculator {
    background-color: thistle;
    width: 320px;
    padding: 20px;
    margin: auto;
    border-radius: 15px;
}

#display {
    width: 90%;
    height: 50px;
    font-size: 25px;
    text-align: right;
    margin-bottom: 15px;
}

button {
    width: 60px;
    height: 50px;
    margin: 5px;
    background-color: lavenderblush;
    border: none;
    border-radius: 10px;
    font-size: 20px;
}

button:hover {
    background-color: plum;
}

.equal {
    background-color: deeppink;
    color: white;
}
```

## OUTPUT:
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/15bf0287-ab8f-4c28-9c2a-5f8d7e4e3589" />

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
