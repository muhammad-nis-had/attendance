function markAttendance(status) {

    let name = document.getElementById("studentName").value;

    if (name === "") {

        alert("Enter student name");

        return;
    }

    // Current Date

    let currentDate = new Date().toLocaleDateString();

    // Save Data in Readable Format

    db.ref("attendance/" + currentDate + "/" + name).set({

        status: status

    });

    // Show Attendance on Screen

    let li = document.createElement("li");

    li.textContent =
        "Name: " + name +
        " | Status: " + status +
        " | Date: " + currentDate;

    document.getElementById("attendanceList").appendChild(li);

    // Clear Input

    document.getElementById("studentName").value = "";
}