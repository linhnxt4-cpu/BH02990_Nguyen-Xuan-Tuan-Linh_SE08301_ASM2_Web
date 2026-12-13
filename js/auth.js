// =============================================================================
// FILE 2: js/auth.js — Đăng ký, Đăng nhập, Đăng xuất và cập nhật Navbar
// =============================================================================

// 1. Đổi thanh Navbar theo trạng thái: Khách (Login/Register) hay Thành viên (Tên + Logout)
function updateNavbarAuth() {
    var user = getCurrentUser();
    var guestBox = document.getElementById("guest-actions");
    var userBox = document.getElementById("user-actions");
    var nameEl = document.getElementById("display-username");

    // Kiểm tra an toàn 1 lần duy nhất ở đầu hàm (thiếu thẻ nào thì dừng luôn tránh crash)
    if (!guestBox || !userBox || !nameEl) 
    {
        return;
    }

    // Dưới đây phẳng lì, chỉ còn đúng 1 cặp if / else!
    if (user && user.username) {
        guestBox.classList.add("d-none");
        guestBox.classList.remove("d-flex");

        userBox.classList.remove("d-none");
        userBox.classList.add("d-flex");

        nameEl.innerText = user.username;
    } else {
        guestBox.classList.remove("d-none");
        guestBox.classList.add("d-flex");

        userBox.classList.add("d-none");
        userBox.classList.remove("d-flex");
    }
}

// 2. Đăng xuất: xóa phiên hiện tại và quay về Trang chủ
function logout() {
    setCurrentUser(null);
    window.location.href = "index.html";
}

// Chạy ngay khi vừa mở trang
updateNavbarAuth();
var btnLogout = document.getElementById("btn-logout");
if (btnLogout) {
    btnLogout.addEventListener("click", logout);
}

// 3. Nút con mắt ẩn / hiện mật khẩu trên trang Login và Register
function setupEye(inputId) {
    var input = document.getElementById(inputId);
    if (!input) return;

    var btn = input.nextElementSibling;
    btn.innerText = "👁";
    btn.onclick = function() {
        if (input.type === "password") {
            input.type = "text";
            btn.innerText = "🙈";
        } else {
            input.type = "password";
            btn.innerText = "👁";
        }
    };
}

setupEye("login-password");
setupEye("register-password");
setupEye("register-confirm-password");

/**
 * Hàm này có nhiệm vụ là bật tắt xem mật khẩu với tham số chính là inputId để lưu lại Id của của chinh cái trường yêu cầu nhập mật khẩu
 * Hàm này được mặc định truyền vào 3 id của 3 trường yêu cầu nhập mật khẩu, nó sẽ truyền vào hàm này ngay sau khi vừa tải trang
 * biến input này dùng để lưu lại chính cái thẻ của ô mà trùng với id của inputId đang lưu
 * Tiếp theo đến kiểm tra an toàn, nó sẽ kiểm tra xem liệu biến input có đang tồn tại hay lưu giữ giá trị nào nếu có thì dừng hàm này luôn
 * Tiếp theo đến biến btn, biến này sẽ lưu chính cái thẻ button nằm ngay dưới cái thẻ mà input đang giữ
 * tiếp theo biến btn được gán thêm thuộc tính giúp hiển thị ra icon
 * sau đó được gán thêm sự kiện click, và chỉ khi người dùng bấm click thì sẽ chạy vào hàm, trong hàm sẽ có block kiểm tra điều kiện
 * đk 1 là kiểm tra xem input type đang là loại gì nếu đang là password thì sẽ đổi tất cả sang text và chuyển đổi icon và ngược lại.
 */

// 4. Xử lý Form Đăng ký (register.html)
// 4. Xử lý Form Đăng ký (register.html)
// 4. Xử lý Form Đăng ký (register.html)
var registerForm = document.getElementById("register-form");

function handleRegisterSubmit(event) {
    event.preventDefault();

    // --- BƯỚC 1: Lấy dữ liệu 6 ô người dùng nhập ---
    var username = document.getElementById("register-username").value.trim();
    var email    = document.getElementById("register-email").value.trim().toLowerCase();
    var phone    = document.getElementById("register-phone").value.trim();
    var password = document.getElementById("register-password").value;
    var confirm  = document.getElementById("register-confirm-password").value;
    var agreed   = document.getElementById("register-terms").checked;

    // --- BƯỚC 2: Dò xem Email hoặc SĐT có bị trùng với tài khoản cũ không ---
    var users = getUsers();
    var emailTaken = false;
    var phoneTaken = false;
    var cleanPhone = normalizePhone(phone);

    for (var j = 0; j < users.length; j++) {
        if (users[j].email.toLowerCase() === email) 
        {
            emailTaken = true;
        }
        if (cleanPhone !== "" && normalizePhone(users[j].phone) === cleanPhone) 
        {
            phoneTaken = true;
        }
    }

    // --- BƯỚC 3: Kiểm tra hợp lệ 6 ô (sai -> hiện đỏ + ok = false, đúng -> xóa đỏ) ---
    var ok = true;

    if (username.length < 2) { showError("register-username", "Name must be at least 2 characters."); ok = false; }
    else                     { showError("register-username", ""); }

    if (!isValidEmail(email)) { showError("register-email", "Please enter a valid @gmail.com address."); ok = false; }
    else if (emailTaken)      { showError("register-email", "This email is already registered."); ok = false; }
    else                      { showError("register-email", ""); }

    if (phone !== "" && !isValidPhone(phone)) { showError("register-phone", "Phone must be 10 digits starting with 0 (or +84)."); ok = false; }
    else if (phoneTaken)                      { showError("register-phone", "This phone number is already registered."); ok = false; }
    else                                      { showError("register-phone", ""); }

    if (password.length < 6) { showError("register-password", "Password must be at least 6 characters."); ok = false; }
    else                     { showError("register-password", ""); }

    if (confirm !== password || confirm === "") { showError("register-confirm-password", "Passwords do not match."); ok = false; }
    else                                        { showError("register-confirm-password", ""); }

    if (!agreed) { showError("register-terms", "You must agree to the Terms of Service."); ok = false; }
    else         { showError("register-terms", ""); }

    if (!ok) {
        showAlert("register-message", "Please fix the errors above.", "danger");
        return;
    }

    // --- BƯỚC 4: Hợp lệ hết -> Tạo tài khoản mới, lưu kho và chuyển trang Login ---
    users.push({
        id: "USR-" + Date.now(),
        username: username,
        email: email,
        password: password,
        phone: phone,
        address: ""
    });
    saveUsers(users);
    setCurrentUser(null);

    showAlert("register-message", "Account created! Redirecting to Login...", "success");
    setTimeout(function() {
        window.location.href = "login.html";
    }, 800);
}

// Khối lệnh gắn sự kiện
if (registerForm) {
    registerForm.addEventListener("submit", handleRegisterSubmit);
}

// 5. Xử lý Form Đăng nhập (login.html)
var loginForm = document.getElementById("login-form");

function handleLoginSubmit(event) {
    event.preventDefault();

    var email = document.getElementById("login-email").value.trim().toLowerCase();
    var password = document.getElementById("login-password").value;

    var ok = true;
    if (!isValidEmail(email)) {
        showError("login-email", "Please enter a valid @gmail.com address.");
        ok = false;
    } else {
        showError("login-email", "");
    }

    if (password.length < 3) {
        showError("login-password", "Please enter your password.");
        ok = false;
    } else {
        showError("login-password", "");
    }

    if (!ok) {
        showAlert("login-message", "Please fix the errors above.", "danger");
        return;
    }

    // Tìm tài khoản khớp cả email và mật khẩu
    var users = getUsers();
    var foundUser = null;
    for (var k = 0; k < users.length; k++) {
        if (users[k].email.toLowerCase() === email && users[k].password === password) {
            foundUser = users[k];
            break;
        }
    }

    if (!foundUser) {
        showError("login-password", "Incorrect email or password.");
        showAlert("login-message", "Invalid login. Demo account: admin@gmail.com / 123", "danger");
        return;
    }

    // Lưu phiên đăng nhập và quay về Trang chủ
    setCurrentUser(foundUser);
    showAlert("login-message", "Welcome back, " + foundUser.username + "!", "success");
    setTimeout(function() {
        window.location.href = "index.html";
    }, 600);
}

// Khối lệnh gắn sự kiện
if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
}
