let allproducts = document.querySelector(".producttts");
let products = [
  { productId: 1, title: "Ankh Zircon",category: "Necklaces",img: "images/Ankh-Zircon-Stone-Necklace-5.avif", price: "967EGP" },
  { productId: 2, title: "Black Owl",category: "Necklaces",img: "images/Black-Owl-Necklace-1.webp", price: "1000EGP" },
  { productId: 3, title: "Blue Butterfly",category: "Necklaces", img: "images/Blue-Butterfly-Necklace-1.webp", price: "876EGP" },
  { productId: 4, title: "BLUE SAPPHIRE",category: "Rings",img: "images/BLUE-SAPPHIRE-PEAR-NECKLACE-1.jpeg", price: "900EGP" },
  { productId: 5, title: "Butterfly Gold", category: "Bracelets", img: "images/Butterfly-Necklace-Gold-Plating-1.avif", price: "988EGP" },
  { productId: 6, title: "COLORFUL-ANGEL",category: "Necklaces", img: "images/COLORFUL-ANGEL-WING-NECKLACE-3.webp", price: "799EGP" },
  { productId: 7, title: "MARQUISE NECKLACE",category: "Necklaces", img: "images/MARQUISE-NECKLACE-3.webp", price: "829EGP" },
  { productId: 8, title: "Purple-Heart",category: "Pendants", img: "images/Mother-Baby-Purple-Heart-Necklace-3.webp", price: "1000EGP" },
  { productId: 9, title: "Strawberry1",category: "Earrings", img: "images/Strawberry1.webp", price: "700EGP" }
];

function drawCartProducts(filteredProducts = products) {
  let y = filteredProducts.map((item) => {
    return `<div class="col-lg-3 producttts">
           <div class="col">
          <div class="products">
          <div class="col-lg-3 product-item">
          <div class="products-items">
          <img class="imgwhj" src="${item.img}" alt="">
          <div class="products-content position-absolute text-center">
            <h6 class="font-monospace productName product-name"data-id="${item.productId}">${item.title}</h6>
            <h6 class="cart-price-price">${item.price}</h6>
            <p class="text-muted mb-1">${item.category}</p>
            <div class="products-lovcart ">
   <a href="signup.html"> <i class="far fa-heart fs-1 favorite-icon" style="cursor:pointer"></i></a>
  <a href="signup.html"><button class="btn btn-danger text-capitalize addToCart">Add to Cart</button></a>
            </div>         
          </div>
        </div>
      </div>
      </div>
      </div>
      </div> `;
  });
  allproducts.innerHTML = y.join("");
}
drawCartProducts();
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter(item => {
    const matchName = item.title.toLowerCase().includes(searchValue);
    const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchName && matchCategory;
  });

  drawCartProducts(filtered);
}

// 🔄 ربط الأحداث
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);