const board = document.getElementById("gameBoard");
const modal = document.getElementById("modal");

let images = [
  "images/tintin.jpg","images/tintin.jpg",
  "images/nutnut.jpg","images/nutnut.jpg",
  "images/elsa.jpg","images/elsa.jpg",
  "images/zeki.jpg","images/zeki.jpg",
  "images/gio.jpg","images/gio.jpg",
  "images/kuting.jpg","images/kuting.jpg",
  "images/mark.jpg","images/mark.jpg",
  "images/sesang.jpg","images/sesang.jpg",
  "images/she.jpg","images/she.jpg",
  "images/joyce.jpg","images/joyce.jpg",
  "images/jenjen.jpg","images/jenjen.jpg",
  "images/zhian.jpg","images/zhian.jpg"
];

// shuffle
images.sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;
let lock = false;

images.forEach(src => {
  const card = document.createElement("div");
  card.classList.add("card");

  const inner = document.createElement("div");
  inner.classList.add("card-inner");

  const front = document.createElement("div");
  front.classList.add("card-front");

  const back = document.createElement("div");
  back.classList.add("card-back");
  back.textContent = "💜";

  const img = document.createElement("img");
  img.src = src;

  front.appendChild(img);
  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  card.addEventListener("click", () => {
    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
      return;
    }

    secondCard = card;
    lock = true;

    const img1 = firstCard.querySelector("img").src;
    const img2 = secondCard.querySelector("img").src;

    if (img1 === img2) {
      reset();
      checkWin();
    } else {
      setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        reset();
      }, 800);
    }
  });

  board.appendChild(card);
});

function reset() {
  firstCard = null;
  secondCard = null;
  lock = false;
}

function checkWin() {
  const all = document.querySelectorAll(".card");
  if ([...all].every(c => c.classList.contains("flipped"))) {
    setTimeout(() => {
      modal.style.display = "flex";
    }, 500);
  }
}

function closeModal() {
  modal.style.display = "none";
}