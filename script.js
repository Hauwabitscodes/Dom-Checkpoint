// ====== SELECT ELEMENTS ======
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");
const totalElement = document.querySelector(".total");

// ====== UPDATE TOTAL FUNCTION ======
function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card-body");

  cards.forEach((card) => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalElement.textContent = total + " $";
}

// ====== INCREASE QUANTITY ======
plusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

// ====== DECREASE QUANTITY ======
minusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    const current = parseInt(quantitySpan.textContent);
    if (current > 0) {
      quantitySpan.textContent = current - 1;
      updateTotal();
    }
  });
});

// ====== DELETE ITEM ======
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// ====== LIKE ITEM ======
heartButtons.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("active");
  });
});
