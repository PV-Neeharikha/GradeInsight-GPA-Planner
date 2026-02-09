function savePlanner() {
  const table = document.getElementById("plannerTable");
  let data = [];

  for (let row of table.rows) {
    let rowData = [];
    for (let cell of row.cells) {
      rowData.push(cell.innerText);
    }
    data.push(rowData);
  }

  localStorage.setItem("studyPlanner", JSON.stringify(data));
  alert("Study Planner Saved!");
}

window.onload = function () {
  const saved = localStorage.getItem("studyPlanner");
  if (!saved) return;

  const data = JSON.parse(saved);
  const table = document.getElementById("plannerTable");

  for (let i = 0; i < table.rows.length; i++) {
    for (let j = 0; j < table.rows[i].cells.length; j++) {
      table.rows[i].cells[j].innerText = data[i][j];
    }
  }
};
