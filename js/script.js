const form = document.querySelector("form");
const output = document.querySelector(".output");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "-";
  const message = document.getElementById("message").value;

  const currentDate = new Date().toString();

  output.innerHTML = `
    <p><strong>Current Time:</strong> ${currentDate}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${dob}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  form.reset();
});