const cartcontent = document.querySelector(".cart-content");

// قراءة السلة من localStorage
function loadCart() {
  cartcontent.innerHTML = ""; // نظف المحتوى القديم
  let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

  if (cart.length === 0) {
    cartcontent.innerHTML = "<p>السلة فارغة 🛍️</p>";
    document.querySelector(".total-price").innerText = "EGP0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const price = parseFloat(item.price.replace("EGP", ""));
    total += price * item.quantity;

    const cartbox = document.createElement("div");
    cartbox.classList.add("cart-box");

    cartbox.innerHTML = `
      <img src="${item.img}" alt="">
      <div class="cart-detail">
        <h5 class="bg-light">${item.title}</h5>
        <p class="bg-light">${item.price}</p>
        <div class="cart-quantity">
          <button class="decrement">-</button>
          <span class="number bg-info">${item.quantity}</span>
          <button class="increment">+</button>
          <button class="remove btn btn-danger btn-sm">حذف</button>
        </div>
      </div>
    `;

    cartcontent.appendChild(cartbox);

    // زر حذف المنتج
    cartbox.querySelector(".remove").addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cartItems", JSON.stringify(cart));
      loadCart();
    });

    // التحكم في الكمية
    cartbox.querySelector(".cart-quantity").addEventListener("click", (e) => {
      if (e.target.classList.contains("increment")) {
        item.quantity++;
      } else if (e.target.classList.contains("decrement") && item.quantity > 1) {
        item.quantity--;
      }
      localStorage.setItem("cartItems", JSON.stringify(cart));
      loadCart();
    });
  });

  document.querySelector(".total-price").innerText = `EGP${total}`;
}

// تحميل السلة عند فتح الصفحة
loadCart();

////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
 // مصفوفة المفضلة من التخزين أو فاضية
let favoriteItems = JSON.parse(localStorage.getItem("favoriteItems")) || [];
let favoritesSection = document.querySelector(".favorites-section");

// حفظ المفضلة في localStorage
function saveFavouriteToLocalStorage() {
  localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
}


// رسم قسم المفضلة
function drawFavorites() {
  if (!favoritesSection) return;
  if (favoriteItems.length === 0) {
    favoritesSection.innerHTML = "<p class='text-center'>لا توجد منتجات مفضلة حتى الآن ❤️</p>";
    return;
  }

  favoritesSection.innerHTML = favoriteItems.map(item => `
    <div class="col-lg-3 col-md-4 col-sm-6 text-center mb-3">
      <div class="product border p-2 position-relative">
        <img src="${item.img}" class="imgwhj w-100">
        <h5 class="mt-2">${item.title}</h5>
        <p>${item.price}</p>
        <button class="btn btn-sm btn-danger remove-fav" data-id="${item.productId}">إزالة</button>
      </div>
    </div>
  `).join("");
}

// إزالة من قسم المفضلة
favoritesSection.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-fav")) {
    let id = parseInt(e.target.dataset.id);
    favoriteItems = favoriteItems.filter(fav => fav.productId !== id);
    saveFavouriteToLocalStorage();
    drawFavorites();
    updateHeartColors();
  }
});

// عند تحميل الصفحة
drawFavorites();
updateHeartColors();












/* ======== شريط البحث ======== */










