// Global Variables
let currentWorkbook = null;
let studentData = {};
let currentAttendance = {};

// Sample student data for each class
const classStudents = {
  "Class 1A": [
    { id: "S001", name: "Alice Johnson" },
    { id: "S002", name: "Bob Smith" },
    { id: "S003", name: "Charlie Brown" },
    { id: "S004", name: "Diana Prince" },
    { id: "S005", name: "Ethan Hunt" },
    { id: "S006", name: "Fiona Green" },
    { id: "S007", name: "George Wilson" },
    { id: "S008", name: "Hannah Lee" },
  ],
  "Class 1B": [
    { id: "S009", name: "Ian Malcolm" },
    { id: "S010", name: "Julia Roberts" },
    { id: "S011", name: "Kevin Hart" },
    { id: "S012", name: "Laura Palmer" },
    { id: "S013", name: "Mike Ross" },
    { id: "S014", name: "Nina Simone" },
  ],
  "Class 2A": [
    { id: "S015", name: "Oscar Wilde" },
    { id: "S016", name: "Patricia Clarke" },
    { id: "S017", name: "Quentin Tarantino" },
    { id: "S018", name: "Rachel Green" },
    { id: "S019", name: "Samuel Jackson" },
    { id: "S020", name: "Tina Turner" },
  ],
  "Class 2B": [
    { id: "S021", name: "Ulysses Grant" },
    { id: "S022", name: "Vanessa Williams" },
    { id: "S023", name: "Walter White" },
    { id: "S024", name: "Xena Warrior" },
    { id: "S025", name: "Yara Shahidi" },
  ],
  "Class 3A": [
    { id: "S026", name: "Zachary Levi" },
    { id: "S027", name: "Amy Adams" },
    { id: "S028", name: "Brandon Lee" },
    { id: "S029", name: "Chloe Kim" },
    { id: "S030", name: "Derek Shepherd" },
  ],
  "Class 3B": [
    { id: "S031", name: "Elena Gilbert" },
    { id: "S032", name: "Felix Felicis" },
    { id: "S033", name: "Gina Rodriguez" },
    { id: "S034", name: "Henry Cavill" },
    { id: "S035", name: "Iris West" },
  ],
};

// Initialize the application
document.addEventListener("DOMContentLoaded", function () {
  updateDateTime();
  setInterval(updateDateTime, 1000);

  setCurrentPeriod();
  setInterval(setCurrentPeriod, 60000); // Update period every minute

  initializeEventListeners();
});

// Update current date and time
function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  document.getElementById("currentDateTime").textContent =
    now.toLocaleDateString("en-US", options);
}

// Set current period based on time
function setCurrentPeriod() {
  const manualOverride = document.getElementById("manualOverride");
  const periodSelect = document.getElementById("periodSelect");

  // Don't auto-update if manual override is enabled
  if (manualOverride && manualOverride.checked) {
    return;
  }

  const now = new Date();
  const currentHour = now.getHours();
  const options = periodSelect.querySelectorAll("option[data-start]");

  let periodFound = false;

  options.forEach((option) => {
    const startHour = parseInt(option.dataset.start);
    const endHour = parseInt(option.dataset.end);

    if (currentHour >= startHour && currentHour < endHour) {
      periodSelect.value = option.value;
      periodFound = true;

      // Trigger change event if class is already selected
      const classSelect = document.getElementById("classSelect");
      if (classSelect.value) {
        loadAttendanceSection();
      }
    }
  });

  if (!periodFound) {
    periodSelect.value = "";
    const defaultOption = periodSelect.querySelector("option[value='']");
    if (currentHour < 8) {
      defaultOption.textContent = "-- Classes Start at 8:00 AM --";
    } else if (currentHour >= 15) {
      defaultOption.textContent = "-- Classes Ended at 3:00 PM --";
    } else if (currentHour === 12) {
      defaultOption.textContent = "-- Lunch Break (12:00 PM - 1:00 PM) --";
    } else {
      defaultOption.textContent = "-- No Period Active --";
    }
  }
}

// Initialize all event listeners
function initializeEventListeners() {
  // Manual override checkbox
  document
    .getElementById("manualOverride")
    .addEventListener("change", function () {
      const periodSelect = document.getElementById("periodSelect");
      const classSelect = document.getElementById("classSelect");

      if (this.checked) {
        // Enable manual period selection
        if (classSelect.value) {
          periodSelect.disabled = false;
        }
        // Reset to default option text
        const defaultOption = periodSelect.querySelector("option[value='']");
        defaultOption.textContent = "-- Select Period --";
      } else {
        // Disable and auto-detect period
        periodSelect.disabled = true;
        setCurrentPeriod();
      }
    });

  // Teacher selection
  document
    .getElementById("teacherSelect")
    .addEventListener("change", function () {
      const classSelect = document.getElementById("classSelect");
      if (this.value) {
        classSelect.disabled = false;
      } else {
        classSelect.disabled = true;
        classSelect.value = "";
        document.getElementById("periodSelect").disabled = true;
        document.getElementById("attendanceSection").style.display = "none";
        document.getElementById("statsSection").style.display = "none";
      }
    });

  // Class selection
  document
    .getElementById("classSelect")
    .addEventListener("change", function () {
      const periodSelect = document.getElementById("periodSelect");
      const manualOverride = document.getElementById("manualOverride");

      if (this.value) {
        // Enable period select if manual override is checked
        if (manualOverride.checked) {
          periodSelect.disabled = false;
        }

        // Always load attendance section when class is selected
        loadAttendanceSection();
      } else {
        periodSelect.disabled = true;
        document.getElementById("attendanceSection").style.display = "none";
        document.getElementById("statsSection").style.display = "none";
      }
    });

  // Period selection (now auto-detected, but keep listener for manual override if needed)
  document
    .getElementById("periodSelect")
    .addEventListener("change", function () {
      const classSelect = document.getElementById("classSelect");
      if (this.value && classSelect.value) {
        loadAttendanceSection();
      } else {
        document.getElementById("attendanceSection").style.display = "none";
        document.getElementById("statsSection").style.display = "none";
      }
    });

  // Quick actions
  document
    .getElementById("markAllPresent")
    .addEventListener("click", () => markAll("present"));
  document
    .getElementById("markAllAbsent")
    .addEventListener("click", () => markAll("absent"));

  // Save and load buttons
  document
    .getElementById("saveAttendance")
    .addEventListener("click", saveAttendanceToExcel);
  document.getElementById("loadExcel").addEventListener("click", () => {
    document.getElementById("excelFileInput").click();
  });
  document
    .getElementById("excelFileInput")
    .addEventListener("change", loadExcelFile);
}

// Load attendance section with students
function loadAttendanceSection() {
  const teacher = document.getElementById("teacherSelect").value;
  const className = document.getElementById("classSelect").value;
  const period = document.getElementById("periodSelect").value;

  if (!teacher || !className) return;

  // Update info display
  document.getElementById("selectedTeacher").textContent = teacher;
  document.getElementById("selectedClass").textContent = className;
  document.getElementById("selectedPeriod").textContent =
    period || "Not Selected";

  // Get students for selected class
  const students = classStudents[className] || [];

  // Reset attendance data
  currentAttendance = {};
  students.forEach((student) => {
    currentAttendance[student.id] = "present"; // Default to present
  });

  // Display students
  displayStudents(students);

  // Show sections
  document.getElementById("attendanceSection").style.display = "block";
  document.getElementById("statsSection").style.display = "block";

  // Update statistics
  updateStatistics();
}

// Display student cards
function displayStudents(students) {
  const studentList = document.getElementById("studentList");
  studentList.innerHTML = "";

  students.forEach((student) => {
    const card = document.createElement("div");
    card.className = "student-card present";
    card.dataset.studentId = student.id;

    card.innerHTML = `
            <div class="student-info">
                <div class="student-name">${student.name}</div>
                <div class="student-id">ID: ${student.id}</div>
            </div>
            <div class="attendance-controls">
                <button class="btn btn-success" onclick="markAttendance('${student.id}', 'present')">
                    ✓ Present
                </button>
                <button class="btn btn-danger" onclick="markAttendance('${student.id}', 'absent')">
                    ✗ Absent
                </button>
            </div>
        `;

    studentList.appendChild(card);
  });
}

// Mark individual attendance
function markAttendance(studentId, status) {
  currentAttendance[studentId] = status;

  const card = document.querySelector(`[data-student-id="${studentId}"]`);
  card.classList.remove("present", "absent");
  card.classList.add(status);

  updateStatistics();
}

// Mark all students
function markAll(status) {
  Object.keys(currentAttendance).forEach((studentId) => {
    currentAttendance[studentId] = status;
    const card = document.querySelector(`[data-student-id="${studentId}"]`);
    card.classList.remove("present", "absent");
    card.classList.add(status);
  });

  updateStatistics();
}

// Update statistics display
function updateStatistics() {
  const total = Object.keys(currentAttendance).length;
  const present = Object.values(currentAttendance).filter(
    (status) => status === "present"
  ).length;
  const absent = total - present;
  const rate = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

  document.getElementById("totalStudents").textContent = total;
  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;
  document.getElementById("attendanceRate").textContent = rate + "%";
}

// Save attendance to Excel
function saveAttendanceToExcel() {
  const teacher = document.getElementById("teacherSelect").value;
  const className = document.getElementById("classSelect").value;
  const period = document.getElementById("periodSelect").value;

  if (!teacher || !className || !period) {
    alert("Please select teacher, class, and period first!");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const students = classStudents[className] || [];

  // Create or update workbook
  let workbook = currentWorkbook || XLSX.utils.book_new();

  // Get or create sheet for this class
  let worksheet = workbook.Sheets[className];
  let data = [];

  if (worksheet) {
    // Load existing data
    data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  } else {
    // Create new sheet with headers
    data.push([
      "Date",
      "Period",
      "Student ID",
      "Student Name",
      "Status",
      "Teacher",
    ]);
  }

  // Add/update attendance data
  students.forEach((student) => {
    const status = currentAttendance[student.id] || "present";

    // Check if record exists for this student, date, and period
    let recordFound = false;
    for (let i = 1; i < data.length; i++) {
      if (
        data[i][0] === today &&
        data[i][1] === period &&
        data[i][2] === student.id
      ) {
        // Update existing record
        data[i][4] = status;
        data[i][5] = teacher;
        recordFound = true;
        break;
      }
    }

    // Add new record if not found
    if (!recordFound) {
      data.push([today, period, student.id, student.name, status, teacher]);
    }
  });

  // Convert back to worksheet
  worksheet = XLSX.utils.aoa_to_sheet(data);

  // Add or update sheet in workbook
  if (workbook.Sheets[className]) {
    workbook.Sheets[className] = worksheet;
  } else {
    XLSX.utils.book_append_sheet(workbook, worksheet, className);
  }

  currentWorkbook = workbook;

  // Download the file
  const fileName = `Attendance_${className.replace(" ", "_")}_${today}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  showMessage("Attendance saved successfully!", "success");
}

// Load Excel file
function loadExcelFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      currentWorkbook = workbook;

      showMessage("Excel file loaded successfully!", "success");

      // Optionally, load existing attendance for current date and class
      loadExistingAttendance(workbook);
    } catch (error) {
      showMessage("Error loading Excel file: " + error.message, "error");
    }
  };

  reader.readAsArrayBuffer(file);

  // Reset file input
  event.target.value = "";
}

// Load existing attendance from Excel
function loadExistingAttendance(workbook) {
  const className = document.getElementById("classSelect").value;
  const period = document.getElementById("periodSelect").value;

  if (!className || !period || !workbook.Sheets[className]) return;

  const today = new Date().toISOString().split("T")[0];
  const worksheet = workbook.Sheets[className];
  const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

  // Skip header row
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (row[0] === today && row[1] === period) {
      const studentId = row[2];
      const status = row[4];

      if (currentAttendance[studentId] !== undefined) {
        currentAttendance[studentId] = status;
        const card = document.querySelector(`[data-student-id="${studentId}"]`);
        if (card) {
          card.classList.remove("present", "absent");
          card.classList.add(status);
        }
      }
    }
  }

  updateStatistics();
}

// Show message to user
function showMessage(text, type) {
  const existingMessage = document.querySelector(".message");
  if (existingMessage) {
    existingMessage.remove();
  }

  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;

  const attendanceSection = document.getElementById("attendanceSection");
  attendanceSection.insertBefore(message, attendanceSection.firstChild);

  setTimeout(() => {
    message.remove();
  }, 5000);
}

// Make functions globally accessible
window.markAttendance = markAttendance;
