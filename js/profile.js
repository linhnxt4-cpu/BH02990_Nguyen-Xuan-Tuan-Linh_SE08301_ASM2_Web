// =============================================================================
// FILE 4: js/profile.js — Trang Hồ sơ: hiển thị thông tin, lịch sử đơn, đổi MK
// =============================================================================

// 1. Lấy 2 chữ cái đầu của họ tên làm Avatar tròn (VD: "Tuan Linh" -> "TL")
function getInitials(name) {
    var rawParts = String(name || "LB").trim().split(" ");
    var parts = [];
    for (var i = 0; i < rawParts.length; i++) {
        if (rawParts[i] !== "") parts.push(rawParts[i]);
    }
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return String(name || "LB").substring(0, 2).toUpperCase();
}

// 2. Vẽ trang Hồ sơ và lọc lịch sử đơn hàng theo đúng userId đang đăng nhập
function renderProfile() {
    var guestView = document.getElementById("profile-guest-view");
    var authView = document.getElementById("profile-auth-view");
    if (!guestView || !authView) return;

    var user = getCurrentUser();
    if (!user || !user.id) {
        guestView.classList.remove("d-none");
        authView.classList.add("d-none");
        return;
    }

    guestView.classList.add("d-none");
    authView.classList.remove("d-none");

    // Đổ thông tin tài khoản lên thẻ Avatar và các ô chỉnh sửa
    document.getElementById("profile-avatar").innerText = getInitials(user.username);
    document.getElementById("profile-display-name").innerText = user.username;
    document.getElementById("profile-display-email").innerText = user.email;
    document.getElementById("profile-username").value = user.username || "";
    document.getElementById("profile-email").value = user.email || "";
    document.getElementById("profile-phone").value = user.phone || "";
    document.getElementById("profile-address").value = user.address || "";

    // Lọc các đơn hàng có userId khớp tài khoản hiện tại và cộng tổng chi tiêu
    var allOrders = readStorage("linhboutique_orders", []);
    var myOrders = [];
    var totalSpent = 0;

    for (var i = 0; i < allOrders.length; i++) {
        if (allOrders[i].userId === user.id) {
            myOrders.push(allOrders[i]);
            totalSpent += Number(allOrders[i].total) || 0;
        }
    }

    document.getElementById("profile-order-count").innerText = myOrders.length;
    document.getElementById("profile-total-spent").innerText = "$" + totalSpent.toFixed(2);

    var ordersBox = document.getElementById("profile-orders-container");
    if (myOrders.length === 0) {
        ordersBox.innerHTML =
            '<div class="text-center py-4 text-secondary">' +
            '<p class="small mb-2">You have not placed any orders yet.</p>' +
            '<a href="clothing.html" class="btn btn-outline-boutique btn-sm">Start Shopping</a></div>';
        return;
    }

    var html = "";
    for (var j = 0; j < myOrders.length; j++) {
        var ord = myOrders[j];
        var itemsHtml = "";
        var listItems;
        if (Array.isArray(ord.items)) {
            listItems = ord.items;
        } else {
            listItems = [];
        }
        for (var k = 0; k < listItems.length; k++) {
            var it = listItems[k];
            itemsHtml += '<li class="small text-secondary">' + it.quantity + ' x ' + it.name +
                         ' (' + it.size + ', ' + it.color + ') — $' + (it.price * it.quantity).toFixed(2) + '</li>';
        }

        html +=
            '<div class="order-history-card">' +
                '<div class="d-flex justify-content-between border-bottom pb-2 mb-2">' +
                    '<div><strong>' + ord.orderCode + '</strong> <span class="small text-secondary ms-2">' + ord.date + '</span></div>' +
                    '<span class="badge bg-success-subtle text-success">' + ord.status + '</span>' +
                '</div>' +
                '<ul class="mb-2 ps-3">' + itemsHtml + '</ul>' +
                '<div class="d-flex justify-content-between small pt-2 border-top">' +
                    '<span class="text-secondary">Payment: <strong>' + ord.paymentMethod + '</strong></span>' +
                    '<span class="fw-bold" style="color:#9e6d4e;">Total: $' + Number(ord.total).toFixed(2) + '</span>' +
                '</div>' +
            '</div>';
    }
    ordersBox.innerHTML = html;
}

renderProfile();

// 3. Form Cập nhật thông tin cá nhân (cho phép trùng Họ tên, chặn trùng SĐT với tài khoản khác)
var profileForm = document.getElementById("profile-update-form");
if (profileForm) {
    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var user = getCurrentUser();
        if (!user) return;

        var newName = document.getElementById("profile-username").value.trim();
        var newPhone = document.getElementById("profile-phone").value.trim();
        var newAddress = document.getElementById("profile-address").value.trim();

        // Kiểm tra SĐT mới có trùng với tài khoản KHÁC không (bỏ qua chính mình bằng id !== user.id)
        var users = getUsers();
        var phoneTaken = false;
        var cleanPhone = normalizePhone(newPhone);

        if (cleanPhone !== "") {
            for (var i = 0; i < users.length; i++) {
                if (users[i].id !== user.id && normalizePhone(users[i].phone) === cleanPhone) {
                    phoneTaken = true;
                    break;
                }
            }
        }

        var ok = true;
        if (newName.length < 2) { showError("profile-username", "Name must be at least 2 characters."); ok = false; }
        else                    { showError("profile-username", ""); }

        if (newPhone !== "" && !isValidPhone(newPhone)) { showError("profile-phone", "Phone must be 10 digits starting with 0 (or +84)."); ok = false; }
        else if (phoneTaken)                            { showError("profile-phone", "This phone number is already used by another account."); ok = false; }
        else                                            { showError("profile-phone", ""); }

        if (newAddress !== "" && !isValidAddress(newAddress)) { showError("profile-address", "Address must be at least 5 characters and include letters."); ok = false; }
        else                                                  { showError("profile-address", ""); }

        if (!ok) {
            showAlert("profile-update-message", "Please fix the errors above.", "danger");
            return;
        }

        // Cập nhật vào danh sách tài khoản và lưu lại phiên hiện tại
        for (var j = 0; j < users.length; j++) {
            if (users[j].id === user.id) {
                users[j].username = newName;
                users[j].phone = newPhone;
                users[j].address = newAddress;
                user = users[j];
                break;
            }
        }
        saveUsers(users);
        setCurrentUser(user);
        updateNavbarAuth();
        renderProfile();
        showAlert("profile-update-message", "Profile updated successfully!", "success");
    });
}

// 4. Form Đổi mật khẩu
var passForm = document.getElementById("password-update-form");
if (passForm) {
    passForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var user = getCurrentUser();
        if (!user) return;

        var currPass = document.getElementById("current-password").value;
        var newPass = document.getElementById("new-password").value;
        var confPass = document.getElementById("confirm-new-password").value;

        var ok = true;
        if (currPass !== user.password) { showError("current-password", "Current password is incorrect."); ok = false; }
        else                            { showError("current-password", ""); }

        if (newPass.length < 6) { showError("new-password", "New password must be at least 6 characters."); ok = false; }
        else                    { showError("new-password", ""); }

        if (confPass !== newPass || confPass === "") { showError("confirm-new-password", "Passwords do not match."); ok = false; }
        else                                         { showError("confirm-new-password", ""); }

        if (!ok) {
            showAlert("password-update-message", "Please fix the errors above.", "danger");
            return;
        }

        var users = getUsers();
        for (var i = 0; i < users.length; i++) {
            if (users[i].id === user.id) {
                users[i].password = newPass;
                user = users[i];
                break;
            }
        }
        saveUsers(users);
        setCurrentUser(user);
        passForm.reset();
        showAlert("password-update-message", "Password updated successfully!", "success");
    });
}

// 5. Nút Logout bên trong trang Profile
var profileLogout = document.getElementById("profile-btn-logout");
if (profileLogout) profileLogout.addEventListener("click", logout);
