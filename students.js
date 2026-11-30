// the database, shared by every page
// id = school student number (not the 13-digit citizen number)
// everything below is only an example, replace it with the real data
var students = [
    { id: "30001", name: "นายกฤษดา ใจดี", room: "5/5", number: 1 },
    { id: "30002", name: "นางสาวกัญญาณัฐ สุขสวัสดิ์", room: "5/5", number: 2 },
    { id: "30003", name: "นายชยพล ทองคำ", room: "5/5", number: 3 },
    { id: "30004", name: "นางสาวณัฐธิดา แก้วมณี", room: "5/5", number: 4 },
    { id: "30005", name: "นายธนกฤต ศรีสุข", room: "5/5", number: 5 },
    { id: "30006", name: "นางสาวปภาวรินทร์ บุญมา", room: "5/5", number: 6 },
    { id: "30007", name: "นายพงศกร รักเรียน", room: "5/5", number: 7 },
    { id: "30008", name: "นางสาวพิมพ์ชนก มีสุข", room: "5/5", number: 8 },
    { id: "30009", name: "นายภูริภัทร วงศ์ใหญ่", room: "5/5", number: 9 },
    { id: "30010", name: "นางสาวมนัสนันท์ ดวงดี", room: "5/5", number: 10 },
    { id: "30011", name: "นายรัชพล สายทอง", room: "5/5", number: 11 },
    { id: "30012", name: "นางสาววรรณิษา พรหมมา", room: "5/5", number: 12 },
    { id: "30013", name: "นายศุภกร เจริญผล", room: "5/5", number: 13 },
    { id: "30014", name: "นางสาวสุชาดา ทองดี", room: "5/5", number: 14 },
    { id: "30015", name: "นายอนุชา ปัญญาดี", room: "5/5", number: 15 },
    { id: "30016", name: "นางสาวอรอุมา ศรีงาม", room: "5/5", number: 16 },
    { id: "30017", name: "นายกิตติพัฒน์ บุญเรือง", room: "5/5", number: 17 },
    { id: "30018", name: "นางสาวชนิดา ใจงาม", room: "5/5", number: 18 },
    { id: "30019", name: "นายธีรภัทร สมบูรณ์", room: "5/5", number: 19 },
    { id: "30020", name: "นางสาวนันทิชา แสงทอง", room: "5/5", number: 20 }
];

// the two advisors of each room, every room used above must be here
var advisors = {
    "5/5": [
        { name: "นายสมชาย ตัวอย่าง", phone: "080-000-0001" },
        { name: "นางสมหญิง ตัวอย่าง", phone: "080-000-0002" }
    ]
};

// everything is saved under the student id, so changing the order
// of the list above never moves a signature to another student
function getSignatureKey(index) {
    return "signature_" + students[index].id;
}

function getRequestKey(index) {
    return "request_" + students[index].id;
}

// the signature is saved as a picture (text starting with "data:image/png")
// if there is no signature yet, this gives null
function getSignature(index) {
    return localStorage.getItem(getSignatureKey(index));
}

function saveSignature(index, picture) {
    localStorage.setItem(getSignatureKey(index), picture);
}

// a request has a reason and a guardian name
// if the student has not asked to leave yet, this gives null
function getRequest(index) {
    return JSON.parse(localStorage.getItem(getRequestKey(index)));
}

// a new request needs a new signature, so the old signature is removed
function saveRequest(index, reason, guardian) {
    localStorage.removeItem(getSignatureKey(index));
    localStorage.setItem(getRequestKey(index), JSON.stringify({
        reason: reason,
        guardian: guardian
    }));
}

function getStatus(index) {
    if (getSignature(index)) {
        return '<span class="approved">อนุมัติแล้ว</span>';
    } else {
        return '<span class="not-approved">ยังไม่อนุมัติ</span>';
    }
}

// makes text typed by a student safe to put inside html
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// the reason and guardian name as html, empty if there is no request
function getRequestHtml(index) {
    var request = getRequest(index);
    if (!request) {
        return "";
    }
    return "เหตุผล: " + escapeHtml(request.reason) +
        "<br>ชื่อผู้ปกครอง: " + escapeHtml(request.guardian);
}
