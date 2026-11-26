var viewBox = document.getElementById("viewBox");
var signatureImage = document.getElementById("signatureImage");
var viewMessage = document.getElementById("viewMessage");

function showTable() {
    var html = "";
    for (var i = 0; i < students.length; i++) {
        html += "<tr>";
        html += "<td>" + (i + 1) + "</td>";
        html += "<td>" + students[i] + "</td>";
        html += "<td>" + getStatus(i) + "</td>";
        html += '<td><button onclick="openViewBox(' + i + ')">ดูรายละเอียด</button></td>';
        html += "</tr>";
    }
    document.getElementById("studentTable").innerHTML = html;
}

// the signature is shown as a normal picture, so it can only be looked at, not changed
function openViewBox(index) {
    document.getElementById("viewName").textContent = students[index];

    var signature = getSignature(index);
    if (signature) {
        viewMessage.innerHTML = '<span class="approved">อนุมัติแล้ว</span> ลายเซ็นครูประจำชั้น:';
        signatureImage.src = signature;
        signatureImage.style.display = "block";
    } else {
        viewMessage.innerHTML = '<span class="not-approved">ยังไม่ได้รับการอนุมัติ</span>';
        signatureImage.style.display = "none";
    }

    viewBox.style.display = "block";
}

document.getElementById("closeButton").addEventListener("click", function () {
    viewBox.style.display = "none";
});

showTable();
