function showTable() {
    var html = "";
    for (var i = 0; i < students.length; i++) {
        html += "<tr>";
        html += "<td>" + students[i].number + "</td>";
        html += "<td>" + students[i].name + "</td>";
        html += "<td>" + getStatus(i) + "</td>";
        html += '<td><button onclick="openViewBox(' + i + ')">ดูรายละเอียด</button></td>';
        html += "</tr>";
    }
    document.getElementById("studentTable").innerHTML = html;
}

showTable();

// update the table when another tab changes something
window.addEventListener("storage", showTable);
