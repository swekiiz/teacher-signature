var canvas = document.getElementById("signatureCanvas");
var ctx = canvas.getContext("2d");
var signBox = document.getElementById("signBox");

var currentStudent = -1; // the student the teacher is signing for
var drawing = false;
var hasDrawn = false;

function showTable() {
    var html = "";
    for (var i = 0; i < students.length; i++) {
        html += "<tr>";
        html += "<td>" + students[i].number + "</td>";
        html += "<td>" + students[i].name + "</td>";
        html += "<td>" + getStatus(i) + "</td>";
        html += '<td><button onclick="openSignBox(' + i + ')">เซ็นอนุมัติ</button></td>';
        html += "</tr>";
    }
    document.getElementById("studentTable").innerHTML = html;
    showNotifications();
}

// one box for each student who asked to leave and is not signed yet
function showNotifications() {
    var html = "";
    var count = 0;
    for (var i = 0; i < students.length; i++) {
        if (getRequest(i) && !getSignature(i)) {
            count++;
            html += '<div class="notification">';
            html += "<b>" + students[i].name + "</b> ";
            html += "ชั้น " + students[i].room + " เลขที่ " + students[i].number + " ขอออกนอกโรงเรียน<br>";
            html += getRequestHtml(i) + "<br>";
            html += '<button onclick="openSignBox(' + i + ')">เซ็นอนุมัติ</button>';
            html += "</div>";
        }
    }
    if (count > 0) {
        html = "<h2>แจ้งเตือน: มีคำขอใหม่ " + count + " รายการ</h2>" + html;
    }
    document.getElementById("notifications").innerHTML = html;
}

function openSignBox(index) {
    currentStudent = index;
    document.getElementById("signName").textContent = students[index].name;
    document.getElementById("signRequest").innerHTML = getRequestHtml(index);
    signBox.style.display = "block";
    resizeCanvas();
}

function closeSignBox() {
    signBox.style.display = "none";
}

// resizing the canvas also erases it
function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";
    hasDrawn = false;
}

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
    hasDrawn = true;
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

// finger on phone
canvas.addEventListener("touchstart", function (e) {
    e.preventDefault();
    startDrawing(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: false });

canvas.addEventListener("touchmove", function (e) {
    e.preventDefault();
    draw(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: false });

canvas.addEventListener("touchend", stopDrawing);

// buttons
document.getElementById("clearButton").addEventListener("click", function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawn = false;
});

document.getElementById("saveButton").addEventListener("click", function () {
    if (!hasDrawn) {
        alert("กรุณาเซ็นชื่อก่อนกดบันทึก");
        return;
    }
    // turn the drawing into a picture and keep it in the browser
    saveSignature(currentStudent, canvas.toDataURL());
    closeSignBox();
    showTable();
});

document.getElementById("cancelButton").addEventListener("click", closeSignBox);

// phones fire "resize" when the address bar hides, so only resize
// when the width really changed, otherwise the signature gets erased
window.addEventListener("resize", function () {
    if (signBox.style.display == "block" && canvas.width != canvas.clientWidth) {
        resizeCanvas();
    }
});

showTable();

// update the page when another tab changes something
window.addEventListener("storage", function (e) {
    showTable();

    // the teacher must not sign for a request that was just replaced
    if (signBox.style.display == "block" && e.key == getRequestKey(currentStudent)) {
        closeSignBox();
        alert("นักเรียนส่งคำขอใหม่ กรุณาตรวจสอบก่อนเซ็นอีกครั้ง");
    }
});
