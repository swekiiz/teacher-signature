// the box for looking at a signature, shared by admin.html and student.html
var viewBox = document.getElementById("viewBox");
var signatureImage = document.getElementById("signatureImage");
var viewMessage = document.getElementById("viewMessage");

// the signature is shown as a normal picture, so it can only be looked at, not changed
function openViewBox(index) {
    document.getElementById("viewName").textContent = students[index].name;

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
