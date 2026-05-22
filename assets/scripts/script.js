const cardsList = document.getElementById("cards-list");
// const cartButton=document.querySelectorAll('.cart');

//loading cards...
async function loadingCards() {
  try {
    const res = await fetch("./data.json");
    const data = await res.json();
    data.forEach((dt) => {
      cardsList.insertAdjacentHTML("beforeend", createElement(dt));
    });
    //
  } catch (error) {
    console.error(error);
  }
}
function createElement(item) {
  // console.log("item", item);
  const { image, name, category, price } = item;
  let itemQuantity = 1;
  const ret = `
    <article class='card'>
          <div class="button-container">
            <img src="${image.desktop} " alt=${name} className="thumb" 
                srcset="${image.mobile} 40w, 
                        ${image.tablet} 80w 
                        ${image.desktop} 1200w" />
            <button class="cart-button" aria-label="Add ${name} to Cart">
              <img  src="./assets/images/icon-add-to-cart.svg" alt="Add ${name} to Cart" class="add-cart">          Add to Cart
            </button> 
            <div class="cart-plus-minus visibility-hidden" 
                data-name="${name}" 
                data-itemQuantity=${itemQuantity}>

            </div><!-- /.cart-plus-minus-->
          </div><!-- ./button-container-->
          <div class="cat">${category}</div>
          <div class="title">${name}</div>
          <p class="price">$${price.toFixed(2)}</p>
      </article>
    `;

  return ret;
}
loadingCards();
toggleButton();

function toggleButton() {
  // debugger;
  // on clicking add to cart delegate its parent container
  cardsList.addEventListener("click", (event) => {
    // console.log(event);
    if (
      event.target.classList.contains("cart-button") ||
      event.target.closest(".cart-button")
    ) {
      const button = event.target.closest(".cart-button");
      // console.log("Button clicked:", button);
      if (button) {
        button.classList.add("active");
        // console.log(button);
      }
      debugger;
      // get the plus-minus container
      const cartPlusMinus = button.nextElementSibling;
      // console.log(cartPlusMinus);
      if (cartPlusMinus) {
        cartPlusMinus.classList.add("active");
        console.log("+-", cartPlusMinus);
        cartPlusMinus.classList.toggle("visibility-hidden");
        const name = button.getAttribute("data-name");
        const itemQuantity = button.getAttribute("data-itemQuantity");

        setupCartPlusMinus(event, name, itemQuantity);
      }
    }
  });
}
function setupCartPlusMinus(e, name, itemQuantity) {
  console.log("setup-name", name);
  // console.log("setup-itemQuantity", itemQuantity);
  // console.log(e);
  debugger;
  const plusMinusButton = e.target.closest(".cart-plus-minus");
  console.log("plus", plusMinusButton);

  // const { name } = item;
  const cont = `
              <span class="access-hidden">${name} Quantity</span>
              <button class="more-less decrement" aria-label="Decrease Quantity"> - </button>
              <span class="item-quantity">${itemQuantity}</span>
              <button class="more-less increment" aria-label="Increase Quantity"> + </button>
              `;
}
