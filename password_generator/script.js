const charSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
    safeCharacters:
        "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*",
};

let availableChars = charSets.uppercase + charSets.lowercase + charSets.numbers;

// DOM elements
let passwordDisplay = document.getElementById("password-string");
let copyBtn = document.getElementById("copy-btn");
let regenerateBtn = document.getElementById("regenerate-btn");

// password length slider
var slider = document.getElementById("range-slider");
var output = document.getElementById("slider-value");
// display default value
output.innerHTML = slider.value;
// update displayed value
slider.oninput = function () {
    output.innerHTML = this.value;
};


console.log(slider)
console.log(output)
console.log(output.innerHTML)