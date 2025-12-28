document.addEventListener("DOMContentLoaded", function () {
    var colorBox = document.getElementById("color-box");
    var button = document.getElementById("change-color-btn");

    function getRandomColorRGB() {
        var r = Math.floor(Math.random() * 256);
        var g = Math.floor(Math.random() * 256);
        var b = Math.floor(Math.random() * 256);
        return "rgb(" + r + "," + g + "," + b + ")";
    }

    button.addEventListener("click", function () {
        colorBox.style.backgroundColor = getRandomColorRGB();
    });
});
