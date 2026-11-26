// shared by teacher.html and admin.html
var students = [
    "นายกฤษดา ใจดี",
    "นางสาวกัญญาณัฐ สุขสวัสดิ์",
    "นายชยพล ทองคำ",
    "นางสาวณัฐธิดา แก้วมณี",
    "นายธนกฤต ศรีสุข",
    "นางสาวปภาวรินทร์ บุญมา",
    "นายพงศกร รักเรียน",
    "นางสาวพิมพ์ชนก มีสุข",
    "นายภูริภัทร วงศ์ใหญ่",
    "นางสาวมนัสนันท์ ดวงดี",
    "นายรัชพล สายทอง",
    "นางสาววรรณิษา พรหมมา",
    "นายศุภกร เจริญผล",
    "นางสาวสุชาดา ทองดี",
    "นายอนุชา ปัญญาดี",
    "นางสาวอรอุมา ศรีงาม",
    "นายกิตติพัฒน์ บุญเรือง",
    "นางสาวชนิดา ใจงาม",
    "นายธีรภัทร สมบูรณ์",
    "นางสาวนันทิชา แสงทอง"
];

// the signature is saved as a picture (text starting with "data:image/png")
// if there is no signature yet, this gives null
function getSignature(index) {
    return localStorage.getItem("signature_" + index);
}

function getStatus(index) {
    if (getSignature(index)) {
        return '<span class="approved">อนุมัติแล้ว</span>';
    } else {
        return '<span class="not-approved">ยังไม่อนุมัติ</span>';
    }
}
