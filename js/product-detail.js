// =============================================================================
// FILE 5: js/product-detail.js — Mở và hiển thị trang Chi tiết sản phẩm (?id=)
// =============================================================================

// 1. Chuyển sang trang chi tiết qua tham số URL (mở nhiều tab không bị đè nhau)
function openProductDetail(productId) {
    window.location.href = "product-detail.html?id=" + productId;
}

// 2. Gắn sự kiện click vào ảnh & tiêu đề của mọi thẻ sản phẩm ngoài trang
var cards = document.querySelectorAll(".product-card");
for (var i = 0; i < cards.length; i++) {
    var addBtn = cards[i].querySelector(".btn-add-cart");
    if (!addBtn) continue;

    var pid = addBtn.getAttribute("data-id");
    var imgBox = cards[i].querySelector(".product-img-wrapper");
    var titleEl = cards[i].querySelector(".product-title");

    if (imgBox) {
        if (!imgBox.querySelector(".product-view-badge")) {
            imgBox.innerHTML += '<span class="product-view-badge"><i class="fa-regular fa-eye me-1"></i>View Details</span>';
        }
        imgBox.setAttribute("onclick", "openProductDetail('" + pid + "')");
    }
    if (titleEl) {
        titleEl.setAttribute("onclick", "openProductDetail('" + pid + "')");
    }
}

// 3. Vẽ giao diện chi tiết khi mở trang product-detail.html
function renderProductDetail() {
    var container = document.getElementById("product-detail-container");
    if (!container) return;

    // Đọc ?id=... trực tiếp từ thanh địa chỉ (mặc định là "1" nếu không truyền)
    var params = new URLSearchParams(window.location.search);
    var product = getProductById(params.get("id") || "1");

    var colors = Array.isArray(product.colors) ? product.colors : ["Default"];
    var sizes = Array.isArray(product.sizes) ? product.sizes : ["Standard"];
    var chosenColor = colors[0];
    var chosenSize = sizes[0];
    var chosenQty = 1;

    // Tạo nút chọn Màu & Size
    var colorBtnsHtml = "";
    for (var c = 0; c < colors.length; c++) {
        colorBtnsHtml += '<button type="button" class="option-btn detail-color-btn' + (c === 0 ? " active" : "") + '" data-color="' + colors[c] + '">' + colors[c] + '</button>';
    }

    var sizeBtnsHtml = "";
    for (var s = 0; s < sizes.length; s++) {
        sizeBtnsHtml += '<button type="button" class="option-btn detail-size-btn' + (s === 0 ? " active" : "") + '" data-size="' + sizes[s] + '">' + sizes[s] + '</button>';
    }

    // Lọc tối đa 4 sản phẩm liên quan cùng danh mục (bỏ qua chính nó)
    var relatedHtml = "";
    var count = 0;
    for (var r = 0; r < productsData.length; r++) {
        var rel = productsData[r];
        if (rel.category === product.category && rel.id !== product.id) {
            relatedHtml +=
                '<div class="col-sm-6 col-lg-3">' +
                    '<article class="product-card h-100 d-flex flex-column">' +
                        '<div class="product-img-wrapper" onclick="openProductDetail(\'' + rel.id + '\')">' +
                            '<img src="' + rel.image + '" alt="' + rel.name + '" loading="lazy">' +
                            '<span class="product-view-badge"><i class="fa-regular fa-eye me-1"></i>View Details</span>' +
                        '</div>' +
                        '<div class="p-3 d-flex flex-column flex-grow-1 justify-content-between">' +
                            '<div><div class="product-category">' + rel.subcategory + '</div>' +
                            '<h3 class="product-title" onclick="openProductDetail(\'' + rel.id + '\')">' + rel.name + '</h3></div>' +
                            '<div class="d-flex justify-content-between align-items-center mt-3">' +
                                '<span class="product-price">$' + rel.price.toFixed(2) + '</span>' +
                                '<button type="button" class="btn btn-outline-boutique btn-sm" onclick="openProductDetail(\'' + rel.id + '\')">View Details</button>' +
                            '</div>' +
                        '</div>' +
                    '</article>' +
                '</div>';
            count++;
            if (count === 4) break;
        }
    }

    // Đổ toàn bộ giao diện chi tiết ra màn hình
    container.innerHTML =
        '<div class="bg-light border-bottom py-3"><div class="container"><nav><ol class="breadcrumb mb-0 small">' +
            '<li class="breadcrumb-item"><a href="index.html" class="text-decoration-none text-secondary">Home</a></li>' +
            '<li class="breadcrumb-item"><a href="' + product.categoryPage + '.html" class="text-decoration-none text-secondary">' + product.category + '</a></li>' +
            '<li class="breadcrumb-item active text-dark fw-semibold">' + product.name + '</li>' +
        '</ol></nav></div></div>' +
        '<section class="py-5"><div class="container"><div class="row g-5 align-items-start">' +
            '<div class="col-lg-6">' +
                '<div class="product-detail-img-box shadow-sm"><img src="' + product.image + '" alt="' + product.name + '"></div>' +
                '<div class="row g-3 mt-3">' +
                    '<div class="col-4"><div class="trust-badge"><i class="fa-solid fa-truck-fast d-block mb-1 fs-6 text-dark"></i>Free Ship $100+</div></div>' +
                    '<div class="col-4"><div class="trust-badge"><i class="fa-solid fa-rotate-left d-block mb-1 fs-6 text-dark"></i>30-Day Returns</div></div>' +
                    '<div class="col-4"><div class="trust-badge"><i class="fa-solid fa-shield-halved d-block mb-1 fs-6 text-dark"></i>100% Authentic</div></div>' +
                '</div>' +
            '</div>' +
            '<div class="col-lg-6">' +
                '<span class="hero-subtitle">' + product.category + ' / ' + product.subcategory + '</span>' +
                '<h1 class="fw-bold mt-2 mb-2" style="font-size:32px;">' + product.name + '</h1>' +
                '<div class="d-flex flex-wrap align-items-center gap-3 mb-3 small text-secondary">' +
                    '<span class="text-warning"><i class="fa-solid fa-star"></i> <strong class="text-dark">' + product.rating + '</strong> (' + product.reviews + ' reviews)</span>' +
                    '<span>|</span><span>SKU: <strong class="text-dark">' + product.sku + '</strong></span>' +
                    '<span>|</span><span class="badge bg-success-subtle text-success">In Stock</span>' +
                '</div>' +
                '<div class="fs-3 fw-bold mb-3" style="color:#9e6d4e;">$' + product.price.toFixed(2) + '</div>' +
                '<p class="text-secondary mb-4" style="line-height:1.7;">' + product.description + '</p>' +
                '<div class="mb-3"><div class="small fw-semibold mb-2">Color: <span id="selected-color-label" class="text-secondary fw-normal">' + chosenColor + '</span></div>' +
                    '<div class="d-flex flex-wrap gap-2">' + colorBtnsHtml + '</div></div>' +
                '<div class="mb-4"><div class="small fw-semibold mb-2">Size: <span id="selected-size-label" class="text-secondary fw-normal">' + chosenSize + '</span></div>' +
                    '<div class="d-flex flex-wrap gap-2">' + sizeBtnsHtml + '</div></div>' +
                '<div class="d-flex flex-wrap align-items-center gap-3 mb-4">' +
                    '<div class="d-flex align-items-center border rounded-2 p-1">' +
                        '<button type="button" id="detail-qty-minus" class="btn btn-sm border-0 px-3 fw-bold">-</button>' +
                        '<span id="detail-qty-value" class="px-3 fw-semibold">1</span>' +
                        '<button type="button" id="detail-qty-plus" class="btn btn-sm border-0 px-3 fw-bold">+</button>' +
                    '</div>' +
                    '<button type="button" id="btn-detail-add-cart" class="btn btn-boutique flex-grow-1"><i class="fa-solid fa-bag-shopping me-2"></i>Add to Cart</button>' +
                    '<button type="button" id="btn-detail-buy-now" class="btn btn-outline-boutique py-2 px-4">Buy Now</button>' +
                '</div>' +
                '<div id="detail-added-alert" class="alert alert-success d-none py-2 small mb-4"></div>' +
                '<div class="detail-specs-box"><h2 class="h6 fw-bold mb-3">Product Specifications &amp; Care</h2>' +
                    '<ul class="list-unstyled small text-secondary mb-0 d-flex flex-column gap-2">' +
                        '<li><strong class="text-dark">Material:</strong> ' + product.material + '</li>' +
                        '<li><strong class="text-dark">Fit &amp; Sizing:</strong> ' + product.fit + '</li>' +
                        '<li><strong class="text-dark">Care Guide:</strong> ' + product.care + '</li>' +
                    '</ul></div>' +
            '</div>' +
        '</div>' +
        '<div class="border-top mt-5 pt-5">' +
            '<div class="d-flex justify-content-between align-items-center mb-4">' +
                '<h2 class="h4 fw-bold mb-0">You May Also Like</h2>' +
                '<a href="' + product.categoryPage + '.html" class="btn btn-outline-boutique btn-sm">View All ' + product.category + '</a>' +
            '</div><div class="row g-4">' + relatedHtml + '</div>' +
        '</div></div></section>';

    // Chọn Màu
    var colorBtns = container.querySelectorAll(".detail-color-btn");
    for (var x = 0; x < colorBtns.length; x++) {
        colorBtns[x].addEventListener("click", function() {
            for (var m = 0; m < colorBtns.length; m++) colorBtns[m].classList.remove("active");
            this.classList.add("active");
            chosenColor = this.getAttribute("data-color");
            document.getElementById("selected-color-label").innerText = chosenColor;
        });
    }

    // Chọn Size
    var sizeBtns = container.querySelectorAll(".detail-size-btn");
    for (var y = 0; y < sizeBtns.length; y++) {
        sizeBtns[y].addEventListener("click", function() {
            for (var n = 0; n < sizeBtns.length; n++) sizeBtns[n].classList.remove("active");
            this.classList.add("active");
            chosenSize = this.getAttribute("data-size");
            document.getElementById("selected-size-label").innerText = chosenSize;
        });
    }

    // Tăng / Giảm số lượng
    document.getElementById("detail-qty-minus").addEventListener("click", function() {
        if (chosenQty > 1) {
            chosenQty--;
            document.getElementById("detail-qty-value").innerText = chosenQty;
        }
    });
    document.getElementById("detail-qty-plus").addEventListener("click", function() {
        chosenQty++;
        document.getElementById("detail-qty-value").innerText = chosenQty;
    });

    // Nút Add to Cart & Buy Now
    document.getElementById("btn-detail-add-cart").addEventListener("click", function() {
        if (addToCart(product.id, chosenSize, chosenColor, chosenQty)) {
            var alertBox = document.getElementById("detail-added-alert");
            alertBox.classList.remove("d-none");
            alertBox.innerHTML = "Added <strong>" + chosenQty + " x " + product.name + "</strong> (" + chosenSize + ", " + chosenColor + ") to your cart!";
        }
    });

    document.getElementById("btn-detail-buy-now").addEventListener("click", function() {
        if (addToCart(product.id, chosenSize, chosenColor, chosenQty)) {
            window.location.href = "cart.html";
        }
    });
}

renderProductDetail();
