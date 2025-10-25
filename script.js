const colors = {
  CSE: "#2196F3",
  ECE: "#FF9800",
  IT: "#4CAF50",
  MECH: "#9C27B0",
  CIVIL: "#F44336"
};
document.getElementById("generateBtn").addEventListener("click", generateSeating);
document.getElementById("shuffleBtn").addEventListener("click", generateSeating);
function generateSeating() {
  const depts = {
    CSE: parseInt(document.getElementById("cse").value) || 0,
    ECE: parseInt(document.getElementById("ece").value) || 0,
    IT: parseInt(document.getElementById("it").value) || 0,
    MECH: parseInt(document.getElementById("mech").value) || 0,
    CIVIL: parseInt(document.getElementById("civil").value) || 0
  };
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  const totalSeats = rows * cols;
  const totalStudents = Object.values(depts).reduce((a,b)=>a+b,0);
  const errorBox = document.getElementById("error");
  const seatingArea = document.getElementById("seatingArea");
  errorBox.textContent = "";
  seatingArea.innerHTML = "";
  if (totalStudents !== totalSeats) {
    errorBox.textContent = `Seat count mismatch. Need ${totalSeats}, got ${totalStudents}.`;
    return;
  }
  const students = [];
  for (const dept in depts) {
    for (let i=1; i<=depts[dept]; i++) {
      students.push({
        dept: dept,
        roll: `${dept}-${String(i).padStart(2,'0')}`,
        color: colors[dept]
      });
    }
  }
  let valid = false;
  let grid = [];
  for (let attempt=0; attempt<400 && !valid; attempt++) {
    const shuffled = [...students].sort(()=>Math.random()-0.5);
    grid = [];
    for (let i=0; i<rows; i++) {
      grid.push(shuffled.slice(i*cols, (i+1)*cols));
    }
    valid = checkGrid(grid);
  }

  if (!valid) {
    errorBox.textContent = "Rearrangement not possible for given input.";
    return;
  }
  seatingArea.style.gridTemplateColumns = `repeat(${cols}, 90px)`;
  for (let r=0; r<rows; r++) {
    for (let c=0; c<cols; c++) {
      const s = grid[r][c];
      const seat = document.createElement("div");
      seat.className = "seat";
      seat.style.background = s.color;
      seat.innerHTML = `<div>${s.roll}</div><div style="font-size:12px;">${s.dept}</div>`;
      seatingArea.appendChild(seat);
    }
  }

  showLegend(depts);
}
function checkGrid(grid) {
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  for (let r=0; r<grid.length; r++) {
    for (let c=0; c<grid[0].length; c++) {
      const d = grid[r][c].dept;
      for (const [dr,dc] of dirs) {
        const rr = r+dr, cc = c+dc;
        if (rr>=0 && rr<grid.length && cc>=0 && cc<grid[0].length) {
          if (grid[rr][cc].dept === d) return false;
        }
      }
    }
  }
  return true;
}
function showLegend(depts) {
  const legend = document.getElementById("legend");
  legend.innerHTML = "";
  for (const dept in depts) {
    if (depts[dept] > 0) {
      const box = document.createElement("div");
      box.className = "deptBox";
      box.innerHTML = `<span class="colorBox" style="background:${colors[dept]}"></span>${dept} (${depts[dept]})`;
      legend.appendChild(box);
    }
  }
}
