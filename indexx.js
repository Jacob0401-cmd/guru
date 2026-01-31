/// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Buttons
    const orderBtn = document.querySelector(".btn-primary");
    const categoryBtn = document.querySelector(".btn-secondary");

    // Order Now button click
    orderBtn.addEventListener("click", () => {
        alert("🛵 Your order has been placed!\nEstimated delivery: 19 minutes.");
    });

    // View Categories button click
    categoryBtn.addEventListener("click", () => {
        alert("📦 Opening product categories...");
    });

    // Dynamic delivery stats (simulation)
    const stats = document.querySelector(".stats span");

    let deliveredCount = 1247;

    setInterval(() => {
        deliveredCount++;
        stats.innerHTML = `✅ ${deliveredCount} delivered today`;
    }, 5000); // updates every 5 seconds

});


let cart = JSON.parse(localStorage.getItem("cart")) || {};


document.addEventListener("DOMContentLoaded", () => {
    const productNames = document.querySelectorAll(".product-namecut");
    
    productNames.forEach(el => {
      const text = el.textContent.trim();
      const limit = 30; // number of characters

      if (text.length > limit) {
        el.textContent = text.substring(0, limit) + "...";
      }
    });
});


function renderProducts(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = Object.values(items).map(p => `
    <p onclick="openProduct('${p.id}')" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">
      <img src="${p.images[0]}" alt="${p.name}" loading="lazy" style="${p.bw ? 'filter: grayscale(100%);' : ''}">
      <small class="station_cart">
        <button type="button" onclick="event.stopPropagation(); updateCart(this, -1)">-</button>
        <span>00</span>
        <button type="button" onclick="event.stopPropagation(); updateCart(this, 1)">+</button>
      </small><br>
      <small style="font-size: xx-small;font-weight: bolder;">${p.quantity}</small><br>
      <small class="product-namecut">${p.name}</small><br>
      <small style="font-size: xx-small;">${p.rating}</small><br>
      <small style="font-size: xx-small;">${p.delivery}</small><br>
      <small style="font-weight: bolder;">₹${p.price} <small><s style="color:gray">${p.mrp}</s></small><span style="color: rgb(9, 105, 231);"> ${p.percent}</span></small>
    </p>
  `).join("");
}

const categoryMap = {
  vegetables: VG,
  grocery: GR,
  snacks: SN,
  beauty: BU,
  stationery: ST,
  cloths: CL,
  fruits: FR,
  drinks:DR,
  icecreams:IC
};

// ✅ Logic: if selectedCategory exists → render only that one
// ✅ else (index page) → render all
if (typeof selectedCategory !== "undefined" && categoryMap[selectedCategory]) {
  renderProducts("productsContainer", categoryMap[selectedCategory]);
} else {
  // Index Page - Show All Categories
  renderProducts("vegetables", VG);
  renderProducts("grocery", GR);
  renderProducts("snacks", SN);
  renderProducts("beauty", BU);
  renderProducts("stationery", ST);
  renderProducts("cloths", CL);
  renderProducts("fruits", FR);
  renderProducts("drinks", DR);
  renderProducts("icecreams", IC);
}


function updateCart(button, change) {
  const qtySpan = button.parentElement.querySelector('span');
  let qty = Number(qtySpan.textContent) || 0;
  qty = Math.max(0, qty + change);
  qtySpan.textContent = qty.toString().padStart(2, "0");

  const productElem = button.closest('p');
  const id = productElem.dataset.id;
  const name = productElem.dataset.name;
  const price = Number(productElem.dataset.price);

  if (qty === 0) {
    delete cart[id];
  } else {
    cart[id] = { id, name, price, quantity: qty };
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

window.addEventListener("DOMContentLoaded", () => {
  cart = JSON.parse(localStorage.getItem("cart")) || {};
  for (const id in cart) {
    const item = cart[id];
    const productElem = document.querySelector(`p[data-id="${id}"]`);
    if (productElem) {
      const qtySpan = productElem.querySelector("span");
      qtySpan.textContent = item.quantity.toString().padStart(2, "0");
    }
  }
});

function openProduct(id){
  const product = [...SN, ...GR, ...VG, ...BU, ...ST, ...CL, ...FR].find(p=>p.id===id);
  if(product){
    const modal = document.getElementById("productDetail");
modal.innerHTML = `
  <span class="closeBtn" onclick="closeDetail()">&times;</span><br>
  <div class="product_show">
    <div class="product_detail">
      ${product.images.map(img => `<img src="${img}" alt="${product.name}" loading="lazy">`).join("")}
    </div>
    <small class="swipe">&#x2B05; Swipe &#x27A1;</small>
    <small>${product.quantity}</small><br>
    <small><b>${product.name}</b></small><br>
    <small style="font-size: xx-small;">${product.rating}</small><br>
    <small style="font-size: xx-small;">${product.delivery}</small><br>
    <small style="font-weight: bolder;">₹${product.price} 
      <small><s style="color:gray">${product.mrp}</s></small>
      <span style="color: rgb(9, 105, 231);"> ${product.percent}</span>
    </small><br>
    <small><b>Health Benefits :</b> ${product.nutritionalinfo || "—"}</small><br>
    <small><b>Highlights :</b> ${product.keyinfo}</small><br>
    <small><b>Key Info :</b> ${product.highlights}</small><br>
    <small><b>Disclaimer :</b> ${product.dis || product.info}</small><br>
    
    <!-- ⭐ Feedback Section -->
    <div class="feedback_section">
      <h4 style="margin-top:10px;">Customer Feedback</h4>
      ${product.feedback && product.feedback.length > 0 
        ? product.feedback.map(fb => `
          <div class="feedback_item" style="border-bottom:1px solid #eee;padding:4px 0;">
            <small><b>${fb.name}</b></small><br>
            <small>${fb.comment}</small>
          </div>
        `).join("")
        : `<small>No feedback yet.</small>`
      }
    </div>
  </div>
`;
modal.classList.add("show");
history.pushState({ modalOpen: true }, "");
  }
}

function closeDetail(){
  const modal = document.getElementById("productDetail");
  modal.classList.remove("show");
  if(history.state && history.state.modalOpen){
    history.back();
  }
}

window.addEventListener("popstate", function(){
  const modal = document.getElementById("productDetail");
  if(modal.classList.contains("show")){
    modal.classList.remove("show");
  }
});

