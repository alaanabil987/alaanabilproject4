let nameofuser = document.querySelector("#nameofuser");
let links = document.querySelector("#links");
let userinfo = document.querySelector("#user-info");

if (localStorage.getItem("username")) {
  links.remove();
  userinfo.style.display = "flex";
  nameofuser.innerHTML = localStorage.getItem("username");
}

let btnlogout = document.querySelector("#logout");
btnlogout.addEventListener("click", function () {
  localStorage.clear();
  setTimeout(() => {
    window.location = "login.html";
  }, 1500);
});

// ///////////////////////////////////////////////////////////////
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
              <i class="far fa-heart fs-1 favorite-icon" style="cursor:pointer"></i>
              <button class="btn btn-danger text-capitalize addToCart">Add to Cart</button>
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
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////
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
// ④ تحسين بسيط بالـ CSS:
////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
let favoriteItems = JSON.parse(localStorage.getItem("favoriteItems")) || [];
let favoritesSection = document.querySelector(".favorites-section");

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("favorite-icon")) {
    let productItem = e.target.closest(".products-items");
    let id = parseInt(productItem.querySelector(".productName").dataset.id);
    let product = products.find(p => p.productId === id);

    if (favoriteItems.some(fav => fav.productId === id)) {
      favoriteItems = favoriteItems.filter(fav => fav.productId !== id);
      e.target.style.color = "black";
    } else {
      favoriteItems.push(product);
      e.target.style.color = "red";
    }

    localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
    drawFavorites();
    updateHeartColors();
  }
});
function updateHeartColors() {
  let heartIcons = document.querySelectorAll(".favorite-icon");
  heartIcons.forEach(icon => {
    let productItem = icon.closest(".products-items");
    let id = parseInt(productItem.querySelector(".productName").dataset.id);
    if (favoriteItems.some(fav => fav.productId === id)) {
      icon.style.color = "red";
    } else {
      icon.style.color = "black";
    }
  });
}
///////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////
const cartcontent = document.querySelector(".cart-content");
const cartCount = document.getElementById("cart-count");

// 🛒 تحميل السلة من localStorage عند فتح الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
  savedCart.forEach(item => {
    createCartBox(item.img, item.title, item.price, item.quantity);
  });
  updateCartCount();
  updatetotalprice();
});

// 🧩 دالة إنشاء عنصر في السلة
function createCartBox(img, title, price, quantity = 1) {
  const cartbox = document.createElement("div");
  cartbox.classList.add("bg-light", "cart-box", "border-danger", "border-2");
  cartbox.innerHTML = `
    <img src="${img}" alt="" class="cart-imge">
    <div class="cart-detail">
      <h2 class="cart-product-title">${title}</h2>
      <span class="cart-price bg-info">${price}</span>
      <div class="cart-quantity">
        <button class="decrement">-</button>
        <span class="number">${quantity}</span>
        <button class="increment">+</button>
        <i class="far fa-trash-alt cart-remove fs-3"></i>
      </div>
    </div>
  `;
  cartcontent.appendChild(cartbox);

  // إزالة المنتج
  const removeBtn = cartbox.querySelector(".cart-remove");
  removeBtn.addEventListener("click", () => {
    cartbox.remove();
    saveCartToLocalStorage();
    updatetotalprice();
    updateCartCount();
  });

  // التحكم في الكمية
  cartbox.querySelector(".cart-quantity").addEventListener("click", event => {
    let numberelement = cartbox.querySelector(".number");
    let quantity = parseInt(numberelement.innerHTML);
    if (event.target.classList.contains("decrement") && quantity > 1) {
      quantity--;
    } else if (event.target.classList.contains("increment")) {
      quantity++;
    }
    numberelement.innerHTML = quantity;
    saveCartToLocalStorage();
    updatetotalprice();
  });
}

// ➕ إضافة منتج للسلة
function addToCart(productbox) {
  const productimgsrc = productbox.querySelector(".imgwhj").src;
  const producttitle = productbox.querySelector(".productName").innerHTML;
  const productprice = productbox.querySelector(".cart-price-price").innerHTML;

  const cartitems = cartcontent.querySelectorAll(".cart-product-title");
  for (let item of cartitems) {
    if (item.innerHTML === producttitle) {
      alert("This item is already in the cart");
      return;
    }
  }

  createCartBox(productimgsrc, producttitle, productprice, 1);
  saveCartToLocalStorage();
  updateCartCount();
  updatetotalprice();
}

// 💾 حفظ السلة في localStorage
function saveCartToLocalStorage() {
  const cartboxes = cartcontent.querySelectorAll(".cart-box");
  const items = [];
  cartboxes.forEach(cartbox => {
    const img = cartbox.querySelector(".cart-imge").src;
    const title = cartbox.querySelector(".cart-product-title").innerHTML;
    const price = cartbox.querySelector(".cart-price").innerHTML;
    const quantity = cartbox.querySelector(".number").innerHTML;
    items.push({ img, title, price, quantity });
  });
  localStorage.setItem("cartItems", JSON.stringify(items));
}

// 🧮 تحديث السعر الإجمالي
function updatetotalprice() {
  const totalelementprice = document.querySelector(".total-price");
  const cartboxes = cartcontent.querySelectorAll(".cart-box");
  let total = 0;
  cartboxes.forEach(cartbox => {
    const priceelement = cartbox.querySelector(".cart-price");
    const quantityelement = cartbox.querySelector(".number");
    const price = parseFloat(priceelement.innerHTML.replace("EGP", ""));
    const quantit = parseInt(quantityelement.innerHTML);
    total += price * quantit;
  });
  totalelementprice.innerHTML = `EGP${total}`;
}

// 🔢 تحديث عدد المنتجات في السلة
function updateCartCount() {
  const count = cartcontent.querySelectorAll(".cart-box").length;
  cartCount.innerHTML = count;
}

// 🎯 زر الإضافة إلى السلة
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("addToCart")) {
    const productbox = e.target.closest(".products-items");
    addToCart(productbox);
  }
});

/////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////
let truck = document.querySelector(".truck")
let productscart =document.querySelector("#products-cart")

truck.addEventListener("click",open=>
 
    // {productscart.style.display="block"} 
// {if(productscart.style.display="block")
  // if (productscart.innerHTML="")
  {productscart.style.display="block"}

)





