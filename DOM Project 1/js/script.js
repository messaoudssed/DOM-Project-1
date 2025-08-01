let plusBtns = Array.from(document.querySelectorAll(".fa-plus-circle"));
let minusBtns = Array.from(document.querySelectorAll(".fa-minus-circle"));
let favs = Array.from(document.querySelectorAll(".fa-heart"));
let deleteBtns = Array.from(document.querySelectorAll(".fa-trash-alt"));
let cards = Array.from(document.querySelectorAll(".card"));

for (let plus of plusBtns) {
  plus.addEventListener("click", function () {
    plus.nextElementSibling.innerHTML++;
    total();
  });
}

for (let minus of minusBtns) {
  minus.addEventListener("click", function () {
    minus.previousElementSibling.innerHTML > 0 &&
      minus.previousElementSibling.innerHTML--;

    total();
  });
}
for (let fav of favs) {
  fav.addEventListener("click", function () {
    // Use getComputedStyle to check the current color
    let currentColor = window.getComputedStyle(fav).color;
    if (currentColor === "rgb(0, 0, 0)") {
      // Check for black
      fav.style.color = "red";
    } else {
      fav.style.color = "black";
    }
  });
}

for (let i = 0; i < deleteBtns.length; i++) {
  deleteBtns[i].addEventListener("click", function () {
    cards[i].remove();
    total();
  });
}

function total() {
  let qte = Array.from(document.querySelectorAll(".quantity"));
  let price = Array.from(document.querySelectorAll(".unit-price"));
  let s = 0;

  for (let i = 0; i < price.length; i++) {
    s += parseFloat(price[i].innerHTML) * parseInt(qte[i].innerHTML);
  }

  // Use querySelector to target the correct element for the total
  document.querySelector(".total").innerHTML = s + " $";
}