// Wait until the HTML (DOM) is ready
document.addEventListener("DOMContentLoaded", function () {
  // Find the box and button in the HTML
  var colorBox = document.getElementById("color-box");
  var btn = document.getElementById("change-color-btn");

  // Function that gives a random number from 0 to 255
  function getRandom() {
    return Math.floor(Math.random() * 256);
  }

  // When you click the button, run this function
  btn.addEventListener("click", function () {
    // Make 3 random numbers for red, green, blue
    var r = getRandom();
    var g = getRandom();
    var b = getRandom();

    // Create a color text like "rgb(100,200,50)"
    var newColor = "rgb(" + r + "," + g + "," + b + ")";

    // Change the color of the box
    colorBox.style.backgroundColor = newColor;
  });
});
