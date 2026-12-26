const MAX = 4;
const COLORS = ["red", "green", "yellow", "purple", "orange"]; // 5 warna target

let bottles = [];
let selected = null;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function initGame() {
  let pool = [];
  COLORS.forEach(c => {
    for (let i = 0; i < MAX; i++) pool.push(c);
  });

  shuffle(pool);
  bottles = [];

  // Buat 5 botol utama dengan target warna di atasnya
  for (let i = 0; i < 5; i++) {
    bottles.push({
      layers: pool.splice(0, MAX),
      target: COLORS[i]
    });
  }

  // Buat 2 botol bantuan kosong (tanpa target)
  for (let i = 0; i < 2; i++) {
    bottles.push({
      layers: [],
      target: null
    });
  }

  selected = null;
  render();
}

function render() {
  const game = document.getElementById("game");
  game.innerHTML = "";

  bottles.forEach((bottle, i) => {
    // Kontainer Wrapper (Papan + Botol)
    const wrapper = document.createElement("div");
    wrapper.className = "bottle-wrapper";

    // --- Membuat Card Label di Atas Botol ---
    const card = document.createElement("div");
    card.className = "color-card";
    
    if (bottle.target) {
      card.innerText = bottle.target.toUpperCase();
      card.style.color = bottle.target;
      card.style.borderBottom = `3px solid ${bottle.target}`;
    } else {
      card.innerText = "BANTUAN";
      card.style.color = "#888";
      card.style.fontSize = "8px";
    }
    wrapper.appendChild(card);

    // --- Membuat Botol ---
    const div = document.createElement("div");
    div.className = "bottle";
    if (selected === i) div.classList.add("selected");

    div.onclick = () => selectBottle(i);

    // Render lapisan warna di dalam botol
    bottle.layers.forEach(color => {
      const layer = document.createElement("div");
      layer.className = "layer";
      layer.style.background = color;
      div.appendChild(layer);
    });

    wrapper.appendChild(div);
    game.appendChild(wrapper);
  });
}

function selectBottle(i) {
  if (selected === null) {
    if (bottles[i].layers.length === 0) return;
    selected = i;
  } else {
    if (selected !== i) pour(selected, i);
    selected = null;
  }
  render();
}

function pour(from, to) {
  const bFrom = bottles[from].layers;
  const bTo = bottles[to].layers;

  if (bFrom.length === 0) return;
  if (bTo.length >= MAX) return;

  const color = bFrom[bFrom.length - 1];
  
  // Aturan tuang: Botol tujuan harus kosong atau warna atasnya sama
  if (bTo.length > 0 && bTo[bTo.length - 1] !== color) return;

  bFrom.pop();
  bTo.push(color);

  checkWin();
}

function checkWin() {
  const isWin = bottles.every(b => {
    // Botol berlabel harus penuh dengan warna yang tepat
    if (b.target) {
      return b.layers.length === MAX && b.layers.every(c => c === b.target);
    }
    // Botol bantuan harus dikosongkan untuk menang
    return b.layers.length === 0;
  });

  if (isWin) {
    setTimeout(() => {
      alert("Hebat! Semua warna tersusun sesuai kartunya! 🎉");
      initGame();
    }, 300);
  }
}

document.getElementById("reset").onclick = initGame;

initGame();
