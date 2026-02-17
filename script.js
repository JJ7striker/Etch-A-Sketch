const changeBtn = document.querySelector(".change");
const resetBtn = document.querySelector(".reset");

const gridSection = document.querySelector(".grid-divs");

function createGrid(size) {
  gridSection.textContent = "";

  for (let i = 0; i < size ** 2; i++) {
    const grid = document.createElement("div");
    grid.setAttribute("class", "grid_item");
    grid.style.width = `${500 / size}px`;
    grid.style.height = `${500 / size}px`;
    gridSection.append(grid);
    grid.addEventListener("mouseover", () => {
      grid.style.background = "red";
    });
  }
}

resetBtn.addEventListener("click", () => {
  const allGridItems = document.querySelectorAll(".grid_item");
  allGridItems.forEach((item) => (item.style.background = "yellow"));
});

createGrid(20);

function getAmount() {
  const rows = parseInt(prompt("Enter number of rows (Max 100): "));

  if (rows > 100 || rows < 1 || isNaN(rows)) {
    alert("This is not a valid number!");
  } else {
    createGrid(rows);
  }
}

getAmount();

changeBtn.addEventListener("click", getAmount);
