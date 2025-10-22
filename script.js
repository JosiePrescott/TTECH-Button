const button = document.querySelector(".large-red-button");
const counterDisplay = document.getElementById("clicks");

let count = 0;

button.addEventListener("click", function() {
    count++;
    counterDisplay.textContent = count;
});

document.addEventListener("DOMContentLoaded", function() {
    const blueSlider = document.getElementById("rangeBlue");
    const redSlider = document.getElementById("rangeRed");
    const greenSlider = document.getElementById("rangeGreen");

    function updateBackgroundColor() {
        const blue = blueSlider.value;
        const red = redSlider.value;
        const green = greenSlider.value;
        const rgbColor = `rgb(${red}, ${green}, ${blue})`;
        document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        colorOutput.textContent = rgbColor; 
    }

    redSlider.addEventListener("input", updateBackgroundColor)
    greenSlider.addEventListener("input", updateBackgroundColor);
    blueSlider.addEventListener("input", updateBackgroundColor);

    updateBackgroundColor();
});