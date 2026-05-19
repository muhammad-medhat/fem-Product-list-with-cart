const cardsList = document.getElementById("cards");
//loading cards...
async function loadingCards() {
  try {
    const res = await fetch("./data.json");
    const data = await res.json();
    data.forEach((dt) => {
      cardsList.insertAdjacentHTML("afterend", createElement(dt));
    });
    //
  } catch (error) {
    console.error(error);
  }
}
function createElement(item) {
  console.log("item", item);
  const { image, name, category, price } = item;
  const ret = `
    <article class='card'>
        <img src=
        "${image.thumbnail} " alt=${name} className="thumb" 
        srcset="${image.mobile} 40vw, ${image.tablet} 80vw ${image.desktop} 1200w" />
        <div class="title">${name}</div>
        <div class="type">${category}</div>
        <p class="price">${price}</p>
        <button>Add to Cart</button>
    </article>
    `;
  // ret.createElement('article')

  return ret;
}
loadingCards();
