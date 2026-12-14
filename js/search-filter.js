// =============================================================================
// FILE 6: js/search-filter.js — Lọc danh mục & Tìm kiếm toàn cửa hàng (3 phần gọn)
// =============================================================================

// ====== PHẦN 1: 2 hàm kiểm tra Khoảng giá & Ghép chữ tìm kiếm dùng chung ======
function matchPrice(price, range) {
    if (range === "under-70") return price < 70;
    if (range === "70-120")   return price >= 70 && price <= 120;
    if (range === "over-120") return price > 120;
    return true;
}

function buildSearchText(product) {
    var text = product.name + " " + product.category + " " + product.subcategory + " " +
               product.material + " " + product.description + " " + product.colors.join(" ");
    return text.toLowerCase();
}






































// ====== PHẦN 2: Bộ lọc trên 3 trang Danh mục (Clothing, Footwear, Accessories) ======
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
    for (var n = 0; n < nodeList.length; n++) items.push(nodeList[n]);

    var activeSub = "all";

    function applyFilter() {
        var keyword = "";
        if (searchInput) keyword = searchInput.value.toLowerCase().trim();
        var priceRange = "all";
        if (priceSelect) priceRange = priceSelect.value;
        var sortBy = "default";
        if (sortSelect) sortBy = sortSelect.value;

        // 1. Sắp xếp danh sách thẻ bằng đổi chỗ cơ bản (dùng dấu > < và biến tạm temp)
        var sorted = [];
        for (var k = 0; k < items.length; k++) sorted.push(items[k]);

        if (sortBy !== "default") {
            for (var a = 0; a < sorted.length; a++) {
                for (var b = a + 1; b < sorted.length; b++) {
                    var pA = getProductById(sorted[a].querySelector(".btn-add-cart").dataset.id);
                    var pB = getProductById(sorted[b].querySelector(".btn-add-cart").dataset.id);
                    var needSwap = false;

                    if (sortBy === "price-asc"  && pA.price > pB.price) needSwap = true;
                    if (sortBy === "price-desc" && pA.price < pB.price) needSwap = true;
                    if (sortBy === "name-asc"   && pA.name > pB.name)   needSwap = true;

                    if (needSwap) {
                        var temp = sorted[a];
                        sorted[a] = sorted[b];
                        sorted[b] = temp;
                    }
                }
            }
        }

        // 2. Dùng biến cờ ok ẩn / hiện từng thẻ theo 3 điều kiện
        var visible = 0;
        for (var i = 0; i < sorted.length; i++) {
            var card = sorted[i];
            listEl.appendChild(card);

            var product = getProductById(card.querySelector(".btn-add-cart").dataset.id);
            var ok = true;

            if (activeSub !== "all" && card.dataset.subcategory !== activeSub) ok = false;
            if (keyword !== "" && !buildSearchText(product).includes(keyword)) ok = false;
            if (!matchPrice(product.price, priceRange))                        ok = false;

            if (ok) {
                card.classList.remove("d-none");
                visible++;
            } else {
                card.classList.add("d-none");
            }
        }

        if (countEl) countEl.innerText = "Showing " + visible + " of " + items.length + " products";
        if (emptyEl) {
            if (visible === 0) emptyEl.classList.remove("d-none");
            else emptyEl.classList.add("d-none");
        }
    }

    function handleSubcategoryClick(event) {
        var btn = event.currentTarget;
        for (var j = 0; j < buttons.length; j++) buttons[j].classList.remove("active");
        btn.classList.add("active");
        activeSub = btn.dataset.subcategory;
        applyFilter();
    }

    function handleResetFilter() {
        activeSub = "all";
        for (var j = 0; j < buttons.length; j++) {
            if (buttons[j].dataset.subcategory === "all") buttons[j].classList.add("active");
            else buttons[j].classList.remove("active");
        }
        if (searchInput) searchInput.value = "";
        if (priceSelect) priceSelect.value = "all";
        if (sortSelect)  sortSelect.value = "default";
        applyFilter();
    }

    for (var b = 0; b < buttons.length; b++) buttons[b].addEventListener("click", handleSubcategoryClick);
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    if (priceSelect) priceSelect.addEventListener("change", applyFilter);
    if (sortSelect)  sortSelect.addEventListener("change", applyFilter);
    if (resetBtn)    resetBtn.addEventListener("click", handleResetFilter);
}

initCategoryFilter("clothing");
initCategoryFilter("footwear");
initCategoryFilter("accessories");




























































// ====== PHẦN 3: Tìm kiếm toàn cửa hàng (Navbar ?q=... & Trang search.html) ======
function sortProducts(list, sortBy) {
    for (var i = 0; i < list.length; i++) {
        for (var j = i + 1; j < list.length; j++) {
            var needSwap = false;
            if (sortBy === "price-asc"  && list[i].price > list[j].price) needSwap = true;
            if (sortBy === "price-desc" && list[i].price < list[j].price) needSwap = true;
            if (sortBy === "name-asc"   && list[i].name > list[j].name)   needSwap = true;

            if (needSwap) {
                var temp = list[i];
                list[i] = list[j];
                list[j] = temp;
            }
        }
    }
}

function renderSearchPage() {
    var grid = document.getElementById("search-results-grid");
    if (!grid) return;

    // 1. Lấy giá trị 4 ô lọc người dùng đang chọn
    var keyword = document.getElementById("search-page-keyword").value.toLowerCase().trim();
    var category = document.getElementById("search-page-category").value;
    var priceRange = document.getElementById("search-page-price").value;
    var sortBy = document.getElementById("search-page-sort").value;

    // 2. Dùng biến cờ ok để lọc sản phẩm hợp lệ vào mảng matched
    var matched = [];
    for (var i = 0; i < productsData.length; i++) {
        var p = productsData[i];
        var ok = true;

        if (keyword !== "" && !buildSearchText(p).includes(keyword)) ok = false;
        if (category !== "all" && p.category !== category)           ok = false;
        if (!matchPrice(p.price, priceRange))                        ok = false;

        if (ok) matched.push(p);
    }

    // 3. Sắp xếp kết quả
    sortProducts(matched, sortBy);

    // 4. Hiện số lượng sản phẩm tìm thấy
    document.getElementById("search-summary-text").innerText =
        "Showing " + matched.length + " of " + productsData.length + " products";

    // 5. Không tìm thấy món nào -> hiện thông báo trống và dừng luôn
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

var navSearchForm = document.getElementById("global-search-form");
var navSearchInput = document.getElementById("global-search-input");

function handleNavSearchSubmit(event) {
    event.preventDefault();
    var q = "";
    if (navSearchInput) q = navSearchInput.value.trim();
    window.location.href = "search.html?q=" + encodeURIComponent(q);
}
if (navSearchForm) navSearchForm.addEventListener("submit", handleNavSearchSubmit);

if (document.getElementById("search-results-grid")) {
    var kwBox = document.getElementById("search-page-keyword");
    var catBox = document.getElementById("search-page-category");
    var priBox = document.getElementById("search-page-price");
    var srtBox = document.getElementById("search-page-sort");
    var resetAllBtn = document.getElementById("btn-reset-global-search");

    function handleResetGlobalSearch() {
        kwBox.value = "";
        if (navSearchInput) navSearchInput.value = "";
        catBox.value = "all";
        priBox.value = "all";
        srtBox.value = "default";
        renderSearchPage();
    }

    function handleChipClick(event) {
        kwBox.value = event.currentTarget.dataset.keyword;
        renderSearchPage();
    }

    kwBox.addEventListener("input", renderSearchPage);
    catBox.addEventListener("change", renderSearchPage);
    priBox.addEventListener("change", renderSearchPage);
    srtBox.addEventListener("change", renderSearchPage);
    resetAllBtn.addEventListener("click", handleResetGlobalSearch);

    var chips = document.querySelectorAll(".keyword-chip");
    for (var c = 0; c < chips.length; c++) chips[c].addEventListener("click", handleChipClick);

    var params = new URLSearchParams(window.location.search);
    var urlQ = params.get("q");
    if (urlQ) {
        kwBox.value = urlQ;
        if (navSearchInput) navSearchInput.value = urlQ;
    }
    renderSearchPage();
}
