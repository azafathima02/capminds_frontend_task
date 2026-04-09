let appointments = [];
let editIndex = null;

// Init
document.addEventListener("DOMContentLoaded", () => {
  loadAppointments();
  renderCalendar();
  renderAppointments();
});

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("collapsed");
}

// Modal
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModalBtn");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

function closeModal() {
  modal.style.display = "none";
}

// Save Appointment
function saveAppointment() {
  const patient = document.getElementById("patient").value;
  const doctor = document.getElementById("doctor").value;
  const hospital = document.getElementById("hospital").value;
  const specialty = document.getElementById("specialty").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!patient || !doctor || !date || !time) {
    alert("Please fill required fields");
    return;
  }

  const appointment = { patient, doctor, hospital, specialty, date, time };

  if (editIndex !== null) {
    appointments[editIndex] = appointment;
    editIndex = null;
  } else {
    appointments.push(appointment);
  }

  localStorage.setItem("appointments", JSON.stringify(appointments));

  renderAppointments();
  renderCalendar();
  closeModal();
}

// Load
function loadAppointments() {
  const data = localStorage.getItem("appointments");
  appointments = data ? JSON.parse(data) : [];
}

// Render Table
function renderAppointments() {
  const table = document.getElementById("appointmentTable");
  table.innerHTML = "";

  appointments.forEach((a, index) => {
    const row = `
      <tr>
        <td>${a.patient}</td>
        <td>${a.doctor}</td>
        <td>${a.hospital}</td>
        <td>${a.specialty}</td>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td>
          <button onclick="editAppointment(${index})">Edit</button>
          <button onclick="deleteAppointment(${index})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

// Calendar
function renderCalendar() {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";

  for (let i = 1; i <= 31; i++) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day";
    dayDiv.innerHTML = `<strong>${i}</strong>`;

    appointments.forEach(a => {
      const day = new Date(a.date).getDate();
      if (day === i) {
        const appt = document.createElement("div");
        appt.className = "appointment";
        appt.innerText = `${a.patient} (${a.time})`;
        dayDiv.appendChild(appt);
      }
    });

    calendar.appendChild(dayDiv);
  }
}

// Delete
function deleteAppointment(index) {
  if (confirm("Delete this appointment?")) {
    appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    renderAppointments();
    renderCalendar();
  }
}

// Edit
function editAppointment(index) {
  const a = appointments[index];

  document.getElementById("patient").value = a.patient;
  document.getElementById("doctor").value = a.doctor;
  document.getElementById("hospital").value = a.hospital;
  document.getElementById("specialty").value = a.specialty;
  document.getElementById("date").value = a.date;
  document.getElementById("time").value = a.time;

  editIndex = index;
  modal.style.display = "block";
}

// Clear form
function clearForm() {
  document.querySelectorAll(".modal-content input").forEach(i => i.value = "");
}

// Search
document.getElementById("searchPatient").addEventListener("input", filter);
document.getElementById("searchDoctor").addEventListener("input", filter);

function filter() {
  const p = document.getElementById("searchPatient").value.toLowerCase();
  const d = document.getElementById("searchDoctor").value.toLowerCase();

  const filtered = appointments.filter(a =>
    a.patient.toLowerCase().includes(p) &&
    a.doctor.toLowerCase().includes(d)
  );

  const table = document.getElementById("appointmentTable");
  table.innerHTML = "";

  filtered.forEach((a, index) => {
    const row = `
      <tr>
        <td>${a.patient}</td>
        <td>${a.doctor}</td>
        <td>${a.hospital}</td>
        <td>${a.specialty}</td>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td></td>
      </tr>
    `;
    table.innerHTML += row;
  });
}