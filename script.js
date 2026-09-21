var canvas = document.getElementById("signatureCanvas");
var ctx = canvas.getContext("2d");
var clearButton = document.getElementById("clearButton");

var drawing = false;

// make the canvas drawing size the same as its size on the screen
function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";
}

// get the x and y position inside the canvas
function getPosition(x, y) {
    var rect = canvas.getBoundingClientRect();
    return {
        x: x - rect.left,
        y: y - rect.top
    };
}

function startDrawing(x, y) {
    var pos = getPosition(x, y);
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

function draw(x, y) {
    if (!drawing) {
        return;
    }
    var pos = getPosition(x, y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
}

function stopDrawing() {
    drawing = false;
}

// mouse
canvas.addEventListener("mousedown", function (e) {
    startDrawing(e.clientX, e.clientY);
});

canvas.addEventListener("mousemove", function (e) {
    draw(e.clientX, e.clientY);
});

canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);

// touch
canvas.addEventListener("touchstart", function (e) {
    e.preventDefault();
    startDrawing(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: false });

canvas.addEventListener("touchmove", function (e) {
    e.preventDefault();
    draw(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: false });

canvas.addEventListener("touchend", stopDrawing);

// clear button
clearButton.addEventListener("click", function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// resizing a canvas erases it, so only do it when the width really changed
// (phones fire "resize" when the address bar hides, and that should not erase the signature)
window.addEventListener("resize", function () {
    if (canvas.width != canvas.clientWidth) {
        resizeCanvas();
    }
});

resizeCanvas();
