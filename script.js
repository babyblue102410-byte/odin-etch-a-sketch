const container = document.querySelector(".container");


const button = document.querySelector(".btn");

function changeGridColor(event) {
  const square = event.target;
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  square.style.backgroundColor = `rgba(${r}, ${g}, ${b})`;
}

button.addEventListener("click", () => {
    let size = 0;

    while (size > 100 || size < 1 || isNaN(size)) {
        size = Number(prompt("How many squares per side?"));
    }

    container.innerHTML = "";

    for (let i = 0; i < size; i++) {
        const row = document.createElement("div");

        for (let j = 0; j < size; j++) {
            const square = document.createElement("div");

            square.addEventListener("mouseenter", changeGridColor);

            row.appendChild(square);
        }

        container.appendChild(row);
    }
}); 