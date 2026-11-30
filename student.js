var requestBox = document.getElementById("requestBox");
var reasonInput = document.getElementById("reasonInput");
var guardianInput = document.getElementById("guardianInput");

var currentStudent = -1; // the student who is asking to leave

function showTable() {
    var html = "";
    for (var i = 0; i < students.length; i++) {
        var status = getStatus(i);
        if (getRequest(i) && !getSignature(i)) {
            status = '<span class="waiting">ส่งคำขอแล้ว รอครูเซ็น</span>';
        }

        html += "<tr>";
        html += "<td>" + students[i].number + "</td>";
        html += "<td>" + students[i].name + "</td>";
        html += "<td>" + status + "</td>";
        html += "<td>";
        html += '<button onclick="openRequestBox(' + i + ')">ขอออกนอกโรงเรียน</button> ';
        html += '<button onclick="openViewBox(' + i + ')">ดูรายละเอียด</button>';
        html += "</td>";
        html += "</tr>";
    }
    document.getElementById("studentTable").innerHTML = html;
}

function openRequestBox(index) {
    currentStudent = index;
    document.getElementById("requestName").textContent = students[index].name;
    reasonInput.value = "";
    guardianInput.value = "";
    viewBox.style.display = "none";
    requestBox.style.display = "block";
}

function closeRequestBox() {
    requestBox.style.display = "none";
}

document.getElementById("requestForm").addEventListener("submit", function (e) {
    e.preventDefault();

    var reason = reasonInput.value.trim();
    var guardian = guardianInput.value.trim();
    if (!reason || !guardian) {
        alert("กรุณาใส่เหตุผลและชื่อผู้ปกครองให้ครบ");
        return;
    }

    if (getSignature(currentStudent) || getRequest(currentStudent)) {
        if (!confirm("มีคำขอหรือลายเซ็นเดิมอยู่แล้ว ถ้าส่งคำขอใหม่ ครูต้องเซ็นใหม่อีกครั้ง ต้องการส่งหรือไม่")) {
            return;
        }
    }

    saveRequest(currentStudent, reason, guardian);
    closeRequestBox();
    showTable();
    alert("ส่งคำขอถึงครูที่ปรึกษาแล้ว");
});

document.getElementById("cancelRequestButton").addEventListener("click", closeRequestBox);

showTable();

// update the table when another tab changes something
window.addEventListener("storage", showTable);
