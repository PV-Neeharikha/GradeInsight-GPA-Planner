const gradePoints = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
  F: 0
};

function calculateGPA() {
  const table = document.getElementById("gpaTable");
  let totalCredits = 0;
  let totalPoints = 0;

  for (let i = 1; i < table.rows.length; i++) {
    const credits = Number(table.rows[i].cells[1].children[0].value);
    const grade = table.rows[i].cells[2].children[0].value;

    if (credits > 0 && grade !== "") {
      totalCredits += credits;
      totalPoints += credits * gradePoints[grade];
    }
  }

  if (totalCredits === 0) {
    alert("Enter at least one course");
    return;
  }

  const gpa = (totalPoints / totalCredits).toFixed(2);
  document.getElementById("result").innerText = "GPA: " + gpa;
}
