// =============================================================================
// FILE 3: js/cart.js — Giỏ hàng riêng từng tài khoản & Thanh toán (4 phần gọn)
// =============================================================================

// ====== PHẦN 1: Đọc, Lưu giỏ hàng theo tài khoản & Kiểm tra đăng nhập ======
function getCart() {
    var key = getCartKey();
    if (!key) return [];
    return readStorage(key, []) || [];
}

function saveCart(cart) {
    var key = getCartKey();
    if (key) writeStorage(key, cart);
}

function requireLogin(actionText) {
    if (getCurrentUser()) return true;
    showLoginModal("Please log in to " + actionText + ".");
    return false;
}
















// ====== PHẦN 2: Thêm mới, Tăng/Giảm số lượng & Xóa sản phẩm trong giỏ ======
function addToCart(productId, size, color, qty) {
    if (!requireLogin("add items to your cart")) return false;

    var product = getProductById(productId);
    var cart = getCart();
    var finalSize = size || product.sizes[0];
    var finalColor = color || product.colors[0];
    var finalQty = qty || 1;

    // Nếu trong giỏ đã có món trùng cả ID + Size + Màu -> cộng thêm số lượng rồi kết thúc luôn
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id && cart[i].size === finalSize && cart[i].color === finalColor) {
            cart[i].quantity += finalQty;
            saveCart(cart);
            renderCart();
            return true;
        }
    }

    // Nếu chạy hết giỏ chưa có -> đẩy thêm dòng sản phẩm mới vào cuối giỏ
    cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: finalSize,
        color: finalColor,
        quantity: finalQty
    });
    saveCart(cart);
    renderCart();
    return true;
}

























function quickAddToCart(productId, btn) {
    if (!addToCart(productId) || !btn) return;
    btn.innerText = "Added ✓";
    btn.classList.add("active");
    setTimeout(function () {
        btn.innerText = "Add to Cart";
        btn.classList.remove("active");
    }, 700);
}





















function changeQty(index, delta) {
    if (!requireLogin("update your cart")) return;
    var cart = getCart();
    if (!cart[index]) return;

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
        return;
    }
    saveCart(cart);
    renderCart();
}






































function removeFromCart(index) {
    if (!requireLogin("update your cart")) return;
    var cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}















// ====== PHẦN 3: Hiển thị số lượng trên Navbar & Vẽ trang Giỏ hàng ======

// 3.1. Khung bên TRÁI: Hiện tổng số món & vẽ danh sách sản phẩm trong giỏ
function renderCartLeft(container, cart, totalItems) {
    document.getElementById("cart-page-count").innerText = totalItems;

    if (cart.length === 0) {
        container.innerHTML =
            '<div class="text-center py-4 text-secondary">' +
            '<i class="fa-solid fa-bag-shopping fa-2x mb-2"></i>' +
            '<p class="mb-0">Your shopping cart is currently empty.</p></div>';
        return;
    }

    var html = "";
    for (var j = 0; j < cart.length; j++) {
        var item = cart[j];
        var lineTotal = (item.price * item.quantity).toFixed(2);
        html +=
            '<div class="d-flex flex-wrap justify-content-between align-items-center border-bottom py-3 gap-3">' +
            '<div class="d-flex align-items-center gap-3">' +
            '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item-img" style="cursor:pointer;" onclick="openProductDetail(\'' + item.id + '\')">' +
            '<div>' +
            '<div class="fw-semibold" style="cursor:pointer;" onclick="openProductDetail(\'' + item.id + '\')">' + item.name + '</div>' +
            '<div class="text-secondary small">Size: ' + item.size + ' | Color: ' + item.color + '</div>' +
            '<div class="text-secondary small">Unit Price: $' + item.price.toFixed(2) + '</div>' +
            '</div>' +
            '</div>' +
            '<div class="d-flex align-items-center gap-3">' +
            '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" onclick="changeQty(' + j + ', -1)">-</button>' +
            '<span class="fw-semibold px-1">' + item.quantity + '</span>' +
            '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" onclick="changeQty(' + j + ', 1)">+</button>' +
            '</div>' +
            '<div class="fw-bold" style="min-width:72px; text-align:right; color:#9e6d4e;">$' + lineTotal + '</div>' +
            '<button type="button" class="btn btn-sm btn-outline-danger" onclick="removeFromCart(' + j + ')"><i class="fa-solid fa-trash"></i></button>' +
            '</div>' +
            '</div>';
    }
    container.innerHTML = html;
}

// 3.2. Khung bên PHẢI: Tính phí ship, tổng hóa đơn & điền sẵn 4 ô thông tin khách
function renderCartRight(user, subtotal) {
    var shipping = 0;
    var shippingText = "$0.00";
    if (subtotal >= 100) {
        shippingText = "Free";
    } else if (subtotal > 0) {
        shipping = 10;
        shippingText = "$10.00";
    }
    var grandTotal = subtotal + shipping;

    document.getElementById("cart-subtotal").innerText = "$" + subtotal.toFixed(2);
    document.getElementById("cart-shipping").innerText = shippingText;
    document.getElementById("cart-total-price").innerText = "$" + grandTotal.toFixed(2);

    var nameBox = document.getElementById("checkout-name");
    if (nameBox.value === "") {
        nameBox.value = user.username || "";
        document.getElementById("checkout-email").value = user.email || "";
        document.getElementById("checkout-phone").value = user.phone || "";
        document.getElementById("checkout-address").value = user.address || "";
    }
}

// 3.3. Hàm tổng hợp: Cập nhật số trên Navbar, kiểm tra đăng nhập rồi gọi vẽ Trái & Phải
function renderCart() {
    var user = getCurrentUser();
    var cart = getCart();

    var totalItems = 0;
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
        subtotal += cart[i].price * cart[i].quantity;
    }

    var navBadge = document.getElementById("cart-count");
    if (navBadge) navBadge.innerText = totalItems;

    var container = document.getElementById("cart-items-container");
    if (!container) return;

    var guestView = document.getElementById("cart-guest-view");
    var authView = document.getElementById("cart-auth-view");
    if (!user) {
        guestView.classList.remove("d-none");
        authView.classList.add("d-none");
        return;
    }
    guestView.classList.add("d-none");
    authView.classList.remove("d-none");

    renderCartLeft(container, cart, totalItems);
    renderCartRight(user, subtotal);
}

renderCart();

// Gắn sự kiện nút "Add to Cart" ngoài danh sách & nút "Clear Cart"
function handleQuickAddClick(event) {
    var btn = event.currentTarget;
    quickAddToCart(btn.dataset.id, btn);
}

var addBtns = document.querySelectorAll(".btn-add-cart");
for (var b = 0; b < addBtns.length; b++) {
    addBtns[b].addEventListener("click", handleQuickAddClick);
}

function handleClearCart() {
    if (!requireLogin("clear your cart")) return;
    saveCart([]);
    renderCart();
}

var btnClear = document.getElementById("btn-clear-cart");
if (btnClear) btnClear.addEventListener("click", handleClearCart);





































































// ====== PHẦN 4: Xử lý Form Đặt hàng Thanh toán (Checkout) ======
function handleCheckoutSubmit(event) {
    event.preventDefault();
    if (!requireLogin("place an order")) return;

    var cart = getCart();
    var errorBox = document.getElementById("checkout-error");
    if (cart.length === 0) {
        errorBox.classList.remove("d-none");
        errorBox.innerText = "Your cart is empty! Please add products first.";
        return;
    }

    var name = document.getElementById("checkout-name").value.trim();
    var email = document.getElementById("checkout-email").value.trim();
    var phone = document.getElementById("checkout-phone").value.trim();
    var address = document.getElementById("checkout-address").value.trim();
    var payment = document.getElementById("checkout-payment").value;

    var ok = true;
    if (name.length < 2) { showError("checkout-name", "Please enter your full name."); ok = false; }
    else { showError("checkout-name", ""); }

    if (!isValidEmail(email)) { showError("checkout-email", "Please enter a valid @gmail.com address."); ok = false; }
    else { showError("checkout-email", ""); }

    if (!isValidPhone(phone)) { showError("checkout-phone", "Phone must be 10 digits starting with 0 (or +84)."); ok = false; }
    else { showError("checkout-phone", ""); }

    if (!isValidAddress(address)) { showError("checkout-address", "Address must be at least 5 characters and include letters."); ok = false; }
    else { showError("checkout-address", ""); }

    if (!ok) {
        errorBox.classList.remove("d-none");
        errorBox.innerText = "Please fix the highlighted fields above.";
        return;
    }
    errorBox.classList.add("d-none");

    var subtotal = 0;
    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
        totalQty += cart[i].quantity;
    }
    var shipping = 0;
    if (subtotal > 0 && subtotal < 100) shipping = 10;
    var finalTotal = subtotal + shipping;
    var orderCode = "LB-" + Date.now();

    var user = getCurrentUser();
    var orders = readStorage("linhboutique_orders", []);
    orders.unshift({
        orderCode: orderCode,
        date: new Date().toLocaleString("en-US"),
        userId: user.id,
        customerName: name,
        paymentMethod: payment,
        items: cart,
        total: finalTotal,
        status: "Confirmed"
    });
    writeStorage("linhboutique_orders", orders);

    var receipt = document.getElementById("order-confirmation");
    receipt.classList.remove("d-none");
    receipt.innerHTML =
        '<h3 class="h5 fw-bold mb-2"><i class="fa-solid fa-circle-check me-2"></i>Order Placed Successfully!</h3>' +
        '<p class="mb-1"><strong>Order Code:</strong> ' + orderCode + '</p>' +
        '<p class="mb-1"><strong>Customer:</strong> ' + name + ' (' + phone + ')</p>' +
        '<p class="mb-1"><strong>Address:</strong> ' + address + '</p>' +
        '<p class="mb-0"><strong>Total Paid (' + totalQty + ' items):</strong> $' + finalTotal.toFixed(2) + '</p>';

    saveCart([]);
    checkoutForm.reset();
    renderCart();
    window.scrollTo(0, 0);
}

var checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) checkoutForm.addEventListener("submit", handleCheckoutSubmit);
