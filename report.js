// Change the subjects here
  const subjects = ["English", "Mathematics", "Science", "Social Studies", "Computing", "R.M.E.", "Creative Arts"];
  const rows = document.getElementById("rows");

  subjects.forEach(function (subject) {
    rows.innerHTML += `<tr>
      <td><input type="text" value="${subject}"></td>
      <td><input type="number" class="cs" min="0" max="30"></td>
      <td><input type="number" class="ex" min="0" max="70"></td>
      <td class="total"></td>
      <td class="grade"></td>
    </tr>`;
  });

  // Change the grading system here
  function grade(score) {
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    if (score >= 40) return "E";
    return "F";
  }

  rows.addEventListener("input", function () {
    let overall = 0;
    for (const row of rows.children) {
      const cs = row.querySelector(".cs");
      const ex = row.querySelector(".ex");
      const totalCell = row.querySelector(".total");
      const gradeCell = row.querySelector(".grade");

      if (cs.value === "" || ex.value === "") {
        totalCell.textContent = "";
        gradeCell.textContent = "";
      } else if (!cs.checkValidity() || !ex.checkValidity()) {
        totalCell.textContent = "Check";
        gradeCell.textContent = "";
      } else {
        const total = Number(cs.value) + Number(ex.value);
        totalCell.textContent = total;
        gradeCell.textContent = grade(total);
        overall += total;
      }
    }
    document.getElementById("overall").textContent = overall;
  });
