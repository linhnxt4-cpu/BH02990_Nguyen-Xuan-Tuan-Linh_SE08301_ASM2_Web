// =============================================================================
// FILE 6: js/search-filter.js — Lọc danh mục & Tìm kiếm toàn cửa hàng
// =============================================================================

// 1. Kiểm tra giá có nằm trong khoảng giá người dùng chọn không
function matchPrice(price, range) {
    if (range === "under-70") return price < 70;
    if (range === "70-120")   return price >= 70 && price <= 120;
    if (range === "over-120") return price > 120;
    return true;
}

// 2. Ghép thông tin sản phẩm thành 1 chuỗi chữ thường để tìm kiếm từ khóa
function buildSearchText(product) {
    var colorsText = "";
    if (Array.isArray(product.colors)) {
        colorsText = product.colors.join(" ");
    }

    var fullText =
        (product.name || "") + " " +
        (product.category || "") + " " +
        (product.subcategory || "") + " " +
        (product.material || "") + " " +
        (product.description || "") + " " +
        colorsText;

    return fullText.toLowerCase();
}

// 3. Bộ lọc dùng chung cho 3 trang: clothing.html, footwear.html, accessories.html
function initCategoryFilter(prefix) {
    var btnBox = document.getElementById(prefix + "-filter-buttons");
    var listEl = document.getElementById(prefix + "-product-list");
    if (!btnBox || !listEl) return;

    var searchInput = document.getElementById("search-" + prefix);
    var priceSelect = document.getElementById("price-filter-" + prefix);
    var sortSelect = document.getElementById("sort-" + prefix);
    var resetBtn = document.getElementById("reset-" + prefix + "-filter");
    var countEl = document.getElementById(prefix + "-result-count");
    var emptyEl = document.getElementById(prefix + "-empty-msg");

    var buttons = btnBox.querySelectorAll("button[data-subcategory]");
    var nodeList = listEl.querySelectorAll(".product-item");
    var items = [];
    for (var n = 0; n < nodeList.length; n++) {
        items.push(nodeList[n]);
    }

    var activeSub = "all";

    // Các hàm hỗ trợ lấy giá và so sánh khi sắp xếp thẻ sản phẩm
    function getCardPrice(card) {
        var btn = card.querySelector(".btn-add-cart");
        if (!btn) return 0;
        return Number(btn.dataset.price) || 0;
    }

    function compareCardPriceAsc(a, b) {
        return getCardPrice(a) - getCardPrice(b);
    }

    function compareCardPriceDesc(a, b) {
        return getCardPrice(b) - getCardPrice(a);
    }

    function compareCardNameAsc(a, b) {
        var nameA = a.querySelector(".product-title").innerText.toLowerCase();
        var nameB = b.querySelector(".product-title").innerText.toLowerCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
    }

    function applyFilter() {
        var keyword = "";
        if (searchInput) {
            keyword = searchInput.value.toLowerCase().trim();
        }

        var priceRange = "all";
        if (priceSelect) {
            priceRange = priceSelect.value;
        }

        var sortBy = "default";
        if (sortSelect) {
            sortBy = sortSelect.value;
        }

        // Tạo bản sao mảng thẻ sản phẩm để sắp xếp mà không làm mất thứ tự gốc
        var sorted = [];
        for (var k = 0; k < items.length; k++) {
            sorted.push(items[k]);
        }

        if (sortBy === "price-asc") {
            sorted.sort(compareCardPriceAsc);
        } else if (sortBy === "price-desc") {
            sorted.sort(compareCardPriceDesc);
        } else if (sortBy === "name-asc") {
            sorted.sort(compareCardNameAsc);
        }

        // Ẩn / hiện từng thẻ khớp đồng thời cả 3 điều kiện: danh mục con + từ khóa + giá
        var visible = 0;
        for (var i = 0; i < sorted.length; i++) {
            var card = sorted[i];
            listEl.appendChild(card);

            var sub = card.dataset.subcategory;
            var addBtn = card.querySelector(".btn-add-cart");
            var price = Number(addBtn.dataset.price) || 0;
            var product = getProductById(addBtn.dataset.id);

            var okSub = (activeSub === "all" || sub === activeSub);
            var okKey = (keyword === "" || buildSearchText(product).includes(keyword));
            var okPrice = matchPrice(price, priceRange);

            if (okSub && okKey && okPrice) {
                card.classList.remove("d-none");
                visible++;
            } else {
                card.classList.add("d-none");
            }
        }

        if (countEl) {
            countEl.innerText = "Showing " + visible + " of " + items.length + " products";
        }
        if (emptyEl) {
            if (visible === 0) {
                emptyEl.classList.remove("d-none");
            } else {
                emptyEl.classList.add("d-none");
            }
        }
    }

    // Xử lý khi bấm nút chọn danh mục con
    function handleSubcategoryClick(event) {
        var btn = event.currentTarget;
        for (var j = 0; j < buttons.length; j++) {
            buttons[j].classList.remove("active");
        }
        btn.classList.add("active");
        activeSub = btn.dataset.subcategory;
        applyFilter();
    }

    for (var b = 0; b < buttons.length; b++) {
        buttons[b].addEventListener("click", handleSubcategoryClick);
    }

    // Xử lý khi bấm nút Reset bộ lọc
    function handleResetFilter() {
        activeSub = "all";
        for (var j = 0; j < buttons.length; j++) {
            if (buttons[j].dataset.subcategory === "all") {
                buttons[j].classList.add("active");
            } else {
                buttons[j].classList.remove("active");
            }
        }
        if (searchInput) searchInput.value = "";
        if (priceSelect) priceSelect.value = "all";
        if (sortSelect)  sortSelect.value = "default";
        applyFilter();
    }

    if (searchInput) searchInput.addEventListener("input", applyFilter);
    if (priceSelect) priceSelect.addEventListener("change", applyFilter);
    if (sortSelect)  sortSelect.addEventListener("change", applyFilter);
    if (resetBtn)    resetBtn.addEventListener("click", handleResetFilter);
}

initCategoryFilter("clothing");
initCategoryFilter("footwear");
initCategoryFilter("accessories");

// Các hàm so sánh sắp xếp dữ liệu sản phẩm trên trang search.html
function compareProductPriceAsc(a, b) {
    return a.price - b.price;
}

function compareProductPriceDesc(a, b) {
    return b.price - a.price;
}

function compareProductNameAsc(a, b) {
    var nameA = a.name.toLowerCase();
    var nameB = b.name.toLowerCase();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
}

// 4. Tìm kiếm toàn cửa hàng trên trang search.html
function renderSearchPage() {
    var grid = document.getElementById("search-results-grid");
    if (!grid) return;

    var keywordInput = document.getElementById("search-page-keyword");
    var keyword = keywordInput.value.toLowerCase().trim();
    var category = document.getElementById("search-page-category").value;
    var priceRange = document.getElementById("search-page-price").value;
    var sortBy = document.getElementById("search-page-sort").value;

    // Lọc các sản phẩm khớp từ khóa, danh mục và khoảng giá
    var matched = [];
    for (var i = 0; i < productsData.length; i++) {
        var p = productsData[i];
        var okKey = (keyword === "" || buildSearchText(p).includes(keyword));
        var okCat = (category === "all" || p.category === category);
        var okPrice = matchPrice(p.price, priceRange);

        if (okKey && okCat && okPrice) {
            matched.push(p);
        }
    }

    // Sắp xếp kết quả
    if (sortBy === "price-asc") {
        matched.sort(compareProductPriceAsc);
    } else if (sortBy === "price-desc") {
        matched.sort(compareProductPriceDesc);
    } else if (sortBy === "name-asc") {
        matched.sort(compareProductNameAsc);
    }

    var summary = document.getElementById("search-summary-text");
    if (keyword !== "") {
        summary.innerText = 'Found ' + matched.length + ' product(s) for "' + keywordInput.value.trim() + '"';
    } else {
        summary.innerText = "Showing " + matched.length + " of " + productsData.length + " products";
    }

    if (matched.length === 0) {
        grid.innerHTML =
            '<div class="col-12"><div class="alert alert-light border text-center py-5">' +
            '<h3 class="h6 fw-bold mb-1">No products found</h3>' +
            '<p class="text-secondary small mb-0">Try another keyword like "Leather", "Sneakers", or click Reset.</p></div></div>';
        return;
    }

    var html = "";
    for (var m = 0; m < matched.length; m++) {
        var item = matched[m];
        html +=
            '<div class="col-sm-6 col-lg-3">' +
                '<article class="product-card h-100 d-flex flex-column">' +
                    '<div class="product-img-wrapper" onclick="openProductDetail(\'' + item.id + '\')">' +
                        '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
                        '<span class="product-view-badge"><i class="fa-regular fa-eye me-1"></i>View Details</span>' +
                    '</div>' +
                    '<div class="p-3 d-flex flex-column flex-grow-1 justify-content-between">' +
                        '<div><div class="product-category">' + item.category + ' · ' + item.subcategory + '</div>' +
                        '<h3 class="product-title" onclick="openProductDetail(\'' + item.id + '\')">' + item.name + '</h3></div>' +
                        '<div class="d-flex justify-content-between align-items-center mt-3">' +
                            '<span class="product-price">$' + item.price.toFixed(2) + '</span>' +
                            '<button type="button" class="btn btn-outline-boutique btn-sm" onclick="quickAddToCart(\'' + item.id + '\', this)">Add to Cart</button>' +
                        '</div>' +
                    '</div>' +
                '</article>' +
            '</div>';
    }
    grid.innerHTML = html;
}

// 5. Thanh tìm kiếm trên Navbar: gửi từ khóa sang trang search.html?q=...
var navSearchForm = document.getElementById("global-search-form");
var navSearchInput = document.getElementById("global-search-input");

function handleNavSearchSubmit(event) {
    event.preventDefault();
    var q = "";
    if (navSearchInput) {
        q = navSearchInput.value.trim();
    }
    window.location.href = "search.html?q=" + encodeURIComponent(q);
}

if (navSearchForm) {
    navSearchForm.addEventListener("submit", handleNavSearchSubmit);
}

// 6. Khởi chạy trang search.html: đọc ?q= từ URL và gắn sự kiện lọc + nút từ khóa gợi ý
if (document.getElementById("search-results-grid")) {
    var kwBox = document.getElementById("search-page-keyword");
    var catBox = document.getElementById("search-page-category");
    var priBox = document.getElementById("search-page-price");
    var srtBox = document.getElementById("search-page-sort");
    var resetAllBtn = document.getElementById("btn-reset-global-search");

    function handleResetGlobalSearch() {
        kwBox.value = "";
        if (navSearchInput) {
            navSearchInput.value = "";
        }
        catBox.value = "all";
        priBox.value = "all";
        srtBox.value = "default";
        renderSearchPage();
    }

    function handleChipClick(event) {
        var chip = event.currentTarget;
        kwBox.value = chip.dataset.keyword;
        renderSearchPage();
    }

    kwBox.addEventListener("input", renderSearchPage);
    catBox.addEventListener("change", renderSearchPage);
    priBox.addEventListener("change", renderSearchPage);
    srtBox.addEventListener("change", renderSearchPage);
    resetAllBtn.addEventListener("click", handleResetGlobalSearch);

    var chips = document.querySelectorAll(".keyword-chip");
    for (var c = 0; c < chips.length; c++) {
        chips[c].addEventListener("click", handleChipClick);
    }

    var params = new URLSearchParams(window.location.search);
    var urlQ = params.get("q");
    if (urlQ) {
        kwBox.value = urlQ;
        if (navSearchInput) {
            navSearchInput.value = urlQ;
        }
    }
    renderSearchPage();
}
