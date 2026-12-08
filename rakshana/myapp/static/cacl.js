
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