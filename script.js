document.getElementById("employeeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dept = document.getElementById("department").value.trim();
  const genre = document.getElementById("genre").value;

  const exercise = document.querySelector('input[name="exercise"]:checked');
  const resources = document.querySelectorAll('input[type="checkbox"]:checked');

  const output = document.getElementById("output");

  if (name === "" || dept === "" || genre === "" || !exercise) {
    output.style.color = "red";
    output.innerHTML = "⚠ Please complete all required fields.";
    return;
  }

  let resourceList = [];
  resources.forEach(item => resourceList.push(item.value));

  output.style.color = "green";
  output.innerHTML = `
    ✔ Form Submitted Successfully <br><br>
    <strong>Name:</strong> ${name}<br>
    <strong>Department:</strong> ${dept}<br>
    <strong>Exercise:</strong> ${exercise.value}<br>
    <strong>Resources:</strong> ${resourceList.join(", ")}<br>
    <strong>Favourite Genre:</strong> ${genre}
  `;
});
