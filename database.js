function getAdvisorHtml(advisor) {
    return advisor.name + '<br><a href="tel:' + advisor.phone + '">' + advisor.phone + "</a>";
}

function showDatabase() {
    var html = "";
    for (var i = 0; i < students.length; i++) {
        var student = students[i];
        var roomAdvisors = advisors[student.room];

        html += "<tr>";
        html += "<td>" + student.id + "</td>";
        html += "<td>" + student.name + "</td>";
        html += "<td>" + student.room + "</td>";
        html += "<td>" + student.number + "</td>";
        html += "<td>" + getAdvisorHtml(roomAdvisors[0]) + "</td>";
        html += "<td>" + getAdvisorHtml(roomAdvisors[1]) + "</td>";
        html += "</tr>";
    }
    document.getElementById("databaseTable").innerHTML = html;
}

showDatabase();
