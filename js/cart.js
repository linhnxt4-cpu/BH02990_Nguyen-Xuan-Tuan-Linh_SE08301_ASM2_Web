// =============================================================================
// FILE 3: js/cart.js — Giỏ hàng riêng từng tài khoản và Thanh toán (Checkout)
// =============================================================================

// 1. Đọc & Lưu giỏ hàng riêng của tài khoản đang đăng nhập theo userId
function getCart() {
    var key = getCartKey();
    if (!key) return [];

    var data = readStorage(key, []);
    if (Array.isArray(data)) {
        return data;
    }
    return [];
}

function saveCart(cart) {
    var key = getCartKey();
    if (key) {
        writeStorage(key, cart);
    }
}

// 2. Chốt chặn đăng nhập trước khi mua hàng (chưa đăng nhập thì hiện thông báo nhắc)
function requireLogin(actionText) {
    var user = getCurrentUser();
    if (user) {
        return true;
    } else {
        showLoginModal("Please log in to " + actionText + ".");
        return false;
    }
}

// 3. Thêm sản phẩm vào giỏ (gộp số lượng nếu trùng cả ID + Size + Màu)
function addToCart(productId, size, color, qty) {
    if (!requireLogin("add items to your cart")) return false;

    var product = getProductById(productId);
    var cart = getCart();

    // Có truyền size/màu/số lượng thì lấy, không truyền thì lấy mặc định đầu tiên
    var finalSize = size || product.sizes[0];
    var finalColor = color || product.colors[0];
    var finalQty = qty || 1;

    var cartKey = product.id + "_" + finalSize + "_" + finalColor;

    // Kiểm tra món này (đúng ID + Size + Màu) đã có trong giỏ chưa
    var found = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].cartKey === cartKey) {
            found = cart[i];
            break;
        }
    }

    if (found) {
        found.quantity += finalQty;
    } else {
        cart.push({
            cartKey: cartKey,
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: finalSize,
            color: finalColor,
            quantity: finalQty
        });
    }

    saveCart(cart);
    renderCart();
    return true;
}

// Hàm mua nhanh từ danh sách sản phẩm hoặc trang tìm kiếm (đổi chữ nút thành "Added ✓")
function quickAddToCart(productId, btn) {
    if (!addToCart(productId)) return;
    if (!btn) return;

    btn.innerText = "Added ✓";
    btn.classList.add("active");
    setTimeout(function() {
        btn.innerText = "Add to Cart";
        btn.classList.remove("active");
    }, 700);
}

// 4. Tăng/giảm số lượng (+1 / -1); nếu giảm về 0 thì tự xóa khỏi giỏ
function changeQty(cartKey, delta) {
    if (!requireLogin("update your cart")) return;

    var cart = getCart();
    var newCart = [];

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].cartKey === cartKey) {
            cart[i].quantity += delta;
            if (cart[i].quantity > 0) {
                newCart.push(cart[i]);
            }
        } else {
            newCart.push(cart[i]);
        }
    }

    saveCart(newCart);
    renderCart();
}

// 5. Xóa hẳn 1 sản phẩm khỏi giỏ hàng
function removeFromCart(cartKey) {
    if (!requireLogin("update your cart")) return;

    var cart = getCart();
    var newCart = [];

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].cartKey !== cartKey) {
            newCart.push(cart[i]);
        }
    }

    saveCart(newCart);
    renderCart();
}

// 6. Cập nhật số giỏ hàng trên Navbar và vẽ toàn bộ giao diện trang cart.html
function renderCart() {
    var user = getCurrentUser();
    var cart = getCart();

    // Tính tổng số lượng và tiền hàng tạm tính (Subtotal)
    var totalItems = 0;
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
        subtotal += cart[i].price * cart[i].quantity;
    }

    var navBadge = document.getElementById("cart-count");
    if (navBadge) {
        navBadge.innerText = totalItems;
    }

    // Nếu không phải trang cart.html thì dừng ở đây
    var container = document.getElementById("cart-items-container");
    if (!container) return;

    var guestView = document.getElementById("cart-guest-view");
    var authView = document.getElementById("cart-auth-view");

    // Chưa đăng nhập thì ẩn giỏ hàng và hiện màn hình yêu cầu đăng nhập
    if (!user || !user.id) {
        if (guestView) guestView.classList.remove("d-none");
        if (authView) authView.classList.add("d-none");
        return;
    }

    if (guestView) guestView.classList.add("d-none");
    if (authView) authView.classList.remove("d-none");

    // Tính phí ship: đơn từ $100 miễn phí, dưới $100 tính $10
    var shipping = 0;
    if (subtotal > 0 && subtotal < 100) {
        shipping = 10;
    }
    var grandTotal = subtotal + shipping;

    document.getElementById("cart-page-count").innerText = totalItems;
    document.getElementById("cart-subtotal").innerText = "$" + subtotal.toFixed(2);
    if (subtotal >= 100) {
        document.getElementById("cart-shipping").innerText = "Free";
    } else {
        document.getElementById("cart-shipping").innerText = "$" + shipping.toFixed(2);
    }
    document.getElementById("cart-total-price").innerText = "$" + grandTotal.toFixed(2);

    // Tự điền sẵn thông tin khách hàng vào form thanh toán nếu đang trống
    var nameBox = document.getElementById("checkout-name");
    if (nameBox && nameBox.value === "") {
        nameBox.value = user.username || "";
        document.getElementById("checkout-email").value = user.email || "";
        document.getElementById("checkout-phone").value = user.phone || "";
        document.getElementById("checkout-address").value = user.address || "";
    }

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
                        '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" onclick="changeQty(\'' + item.cartKey + '\', -1)">-</button>' +
                        '<span class="fw-semibold px-1">' + item.quantity + '</span>' +
                        '<button type="button" class="btn btn-outline-secondary btn-sm qty-btn" onclick="changeQty(\'' + item.cartKey + '\', 1)">+</button>' +
                    '</div>' +
                    '<div class="fw-bold" style="min-width:72px; text-align:right; color:#9e6d4e;">$' + lineTotal + '</div>' +
                    '<button type="button" class="btn btn-sm btn-outline-danger" onclick="removeFromCart(\'' + item.cartKey + '\')"><i class="fa-solid fa-trash"></i></button>' +
                '</div>' +
            '</div>';
    }
    container.innerHTML = html;
}

renderCart();

// 7. Gắn sự kiện cho các nút "Add to Cart" ngoài Trang chủ và 3 trang Danh mục
function handleQuickAddClick(event) {
    var btn = event.currentTarget;
    quickAddToCart(btn.dataset.id, btn);
}

var addBtns = document.querySelectorAll(".btn-add-cart");
for (var b = 0; b < addBtns.length; b++) {
    addBtns[b].addEventListener("click", handleQuickAddClick);
}

// 8. Nút "Clear Cart" xóa toàn bộ giỏ hàng
function handleClearCart() {
    if (!requireLogin("clear your cart")) return;
    saveCart([]);
    renderCart();
}

var btnClear = document.getElementById("btn-clear-cart");
if (btnClear) {
    btnClear.addEventListener("click", handleClearCart);
}

// 9. Xử lý Form Thanh toán: kiểm tra dữ liệu, sinh mã đơn LB-... và lưu lịch sử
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
    if (name.length < 2) {
        showError("checkout-name", "Please enter your full name.");
        ok = false;
    } else {
        showError("checkout-name", "");
    }

    if (!isValidEmail(email)) {
        showError("checkout-email", "Please enter a valid @gmail.com address.");
        ok = false;
    } else {
        showError("checkout-email", "");
    }

    if (!isValidPhone(phone)) {
        showError("checkout-phone", "Phone must be 10 digits starting with 0 (or +84).");
        ok = false;
    } else {
        showError("checkout-phone", "");
    }

    if (!isValidAddress(address)) {
        showError("checkout-address", "Address must be at least 5 characters and include letters.");
        ok = false;
    } else {
        showError("checkout-address", "");
    }

    if (!ok) {
        errorBox.classList.remove("d-none");
        errorBox.innerText = "Please fix the highlighted fields above.";
        return;
    }
    errorBox.classList.add("d-none");

    // Tính tổng hóa đơn và tạo mã đơn duy nhất bằng Date.now()
    var subtotal = 0;
    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
        totalQty += cart[i].quantity;
    }

    var shipping = 0;
    if (subtotal > 0 && subtotal < 100) {
        shipping = 10;
    }
    var finalTotal = subtotal + shipping;
    var orderCode = "LB-" + Date.now();

    // Lưu đơn hàng gắn với userId vào linhboutique_orders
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

    // Hiện biên lai xác nhận và xóa sạch giỏ hàng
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
if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);
}
