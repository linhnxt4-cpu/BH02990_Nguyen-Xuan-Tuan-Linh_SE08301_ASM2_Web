// =============================================================================
// FILE 7: js/forms.js — Xử lý Form Liên hệ (about.html) và Bản tin (index.html)
// =============================================================================

// 1. Form Liên hệ trên trang About
var contactForm = document.getElementById("contact-form"); // Khối lệnh xử lý sự kiện
function handleContactSubmit(event) {
    event.preventDefault();

    var name = document.getElementById("contact-name").value.trim();
    var email = document.getElementById("contact-email").value.trim();
    var text = document.getElementById("contact-text").value.trim();

    var ok = true;
    if (name.length < 2) {
        showError("contact-name", "Please enter your name.");
        ok = false;
    } else {
        showError("contact-name", "");
    }

    if (!isValidEmail(email)) {
        showError("contact-email", "Please enter a valid @gmail.com address.");
        ok = false;
    } else {
        showError("contact-email", "");
    }

    if (text.length < 10) {
        showError("contact-text", "Message must be at least 10 characters.");
        ok = false;
    } else {
        showError("contact-text", "");
    }

    if (!ok) {
        showAlert("contact-message", "Please fix the errors above.", "danger");
        return;
    }

    showAlert("contact-message", "Thank you, " + name + "! We will reply within 24 hours.", "success");
    contactForm.reset();
}

// Khối lệnh gắn sự kiện 
if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmit);
}


// 2. Form Đăng ký nhận bản tin ở cuối Trang chủ
// 2. Form Đăng ký nhận bản tin ở cuối Trang chủ
var newsletterForm = document.getElementById("newsletter-form");

function handleNewsletterSubmit(event) {
    event.preventDefault();

    var email = document.getElementById("newsletter-email").value.trim();
    var msgBox = document.getElementById("newsletter-message");

    if (!isValidEmail(email)) {
        msgBox.className = "w-100 small text-warning";
        msgBox.innerText = "Please enter a valid @gmail.com address.";
        return;
    }

    msgBox.className = "w-100 small text-success fw-semibold";
    msgBox.innerText = "Thank you for subscribing! Check your inbox for your 10% code.";
    newsletterForm.reset();
}

// Khối lệnh gắn sự kiện
if (newsletterForm) {
    newsletterForm.addEventListener("submit", handleNewsletterSubmit);
}
