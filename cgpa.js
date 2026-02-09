function calculateCGPA() {
  const table = document.getElementById("cgpaTable");
  let totalCredits = 0;
  let totalPoints = 0;

  for (let i = 1; i < table.rows.length; i++) {
    const credits = Number(table.rows[i].cells[1].children[0].value);
    const gpa = Number(table.rows[i].cells[2].children[0].value);

    if (credits > 0 && gpa >= 0) {
      totalCredits += credits;
      totalPoints += credits * gpa;
    }
  }

  if (totalCredits === 0) {
    alert("Enter at least one semester");
    return;
  }

  const cgpa = (totalPoints / totalCredits).toFixed(2);
  document.getElementById("cgpaResult").innerText = "CGPA: " + cgpa;
}
