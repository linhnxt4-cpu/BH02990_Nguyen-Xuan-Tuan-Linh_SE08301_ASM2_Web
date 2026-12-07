// =============================================================================
// FILE 1: js/data.js — Kho dữ liệu sản phẩm và các hàm dùng chung cho cả web
// =============================================================================

// 1. Danh sách 20 sản phẩm của cửa hàng (dữ liệu tĩnh, không cần học thuộc)
var productsData = [
    {
        id: "1",
        sku: "LB-CL-001",
        name: "Classic Wool Trench Coat",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Outerwear",
        price: 145,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 42,
        description: "A structured double-breasted wool trench coat designed for cool autumn and winter days. Features a clean lapel collar, deep side pockets, and a smooth breathable lining for effortless layering.",
        material: "80% Australian Wool, 20% Recycled Polyester",
        fit: "Relaxed tailored fit — true to size",
        care: "Dry clean only; steam lightly to remove creases",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Camel", "Charcoal", "Sand"]
    },
    {
        id: "2",
        sku: "LB-CL-002",
        name: "Minimalist Cotton Knit Sweater",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Tops & Knitwear",
        price: 68,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 35,
        description: "Soft mid-weight crewneck sweater knitted from combed organic cotton. Designed with ribbed cuffs and hem to hold its shape all day while remaining lightweight and breathable.",
        material: "100% Organic Combed Cotton",
        fit: "Regular comfortable fit",
        care: "Machine wash cold on gentle cycle, lay flat to dry",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Ivory", "Heather Grey", "Black"]
    },
    {
        id: "3",
        sku: "LB-CL-003",
        name: "Relaxed Linen Oxford Shirt",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Tops & Knitwear",
        price: 55,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviews: 28,
        description: "An everyday button-down shirt crafted from a cool linen-cotton weave. Pairs seamlessly with tailored trousers for the office or denim for casual weekends.",
        material: "55% European Linen, 45% Cotton",
        fit: "Relaxed modern fit",
        care: "Machine wash cold, iron on medium heat while damp",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Indigo Blue", "Crisp White", "Olive"]
    },
    {
        id: "4",
        sku: "LB-CL-004",
        name: "Tailored Pleated Trousers",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Trousers",
        price: 79,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 31,
        description: "High-waisted pleated trousers with a crisp drape and tapered ankle silhouette. Engineered with subtle stretch for all-day movement without losing its sharp tailored crease.",
        material: "72% Tencel Twill, 25% Cotton, 3% Elastane",
        fit: "Tailored tapered leg",
        care: "Cold gentle wash, hang dry",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Dusty Rose", "Beige", "Black"]
    },
    {
        id: "5",
        sku: "LB-FW-005",
        name: "Urban Runner Red Sneakers",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Sneakers",
        price: 110,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 54,
        description: "Featherlight daily runners featuring an engineered breathable mesh upper and high-rebound cushioned midsole. Built for city commutes and long walking days.",
        material: "Breathable Knit Mesh Upper, EVA Cushioned Sole",
        fit: "True to EU sizing",
        care: "Spot clean with mild soap and soft brush",
        sizes: ["38", "39", "40", "41", "42", "43"],
        colors: ["Crimson Red", "All Black", "Cloud White"]
    },
    {
        id: "6",
        sku: "LB-FW-006",
        name: "Suede Chelsea Ankle Boots",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Boots",
        price: 135,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 39,
        description: "Handcrafted slip-on Chelsea boots cut from water-repellent calf suede with elastic side gussets and a grippy crepe rubber outsole for reliable traction.",
        material: "100% Water-Repellent Calf Suede, Leather Lining",
        fit: "Standard fit; size up if between sizes",
        care: "Brush gently with suede brush; apply protector spray",
        sizes: ["38", "39", "40", "41", "42", "43"],
        colors: ["Warm Tan", "Espresso Brown", "Black"]
    },
    {
        id: "7",
        sku: "LB-FW-007",
        name: "Retro Court Leather Sneakers",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Sneakers",
        price: 95,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 47,
        description: "Inspired by 1980s court classics, these low-profile sneakers combine supple full-grain leather panels with a stitched cupsole and padded memory-foam collar.",
        material: "Full-Grain Leather Upper, Stitched Rubber Outsole",
        fit: "True to size",
        care: "Wipe clean with damp cloth and leather conditioner",
        sizes: ["38", "39", "40", "41", "42", "43"],
        colors: ["Multi Retro", "White / Gum", "Off-White"]
    },
    {
        id: "8",
        sku: "LB-FW-008",
        name: "Minimalist Pastel Trainers",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Sneakers",
        price: 105,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviews: 29,
        description: "Clean-lined lifestyle trainers accented with subtle pastel tones and a sculpted lightweight sole. Effortlessly elevates casual denim, skirts, and linen sets.",
        material: "Vegan Leather & Suede Trim, Rubber Sole",
        fit: "True to size",
        care: "Clean gently with damp cloth; air dry away from heat",
        sizes: ["36", "37", "38", "39", "40", "41"],
        colors: ["Pastel Cream", "White / Blush", "Stone"]
    },
    {
        id: "9",
        sku: "LB-AC-009",
        name: "Minimalist Leather Tote Bag",
        category: "Accessories",
        categoryPage: "accessories",
        subcategory: "Bags",
        price: 89,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 41,
        description: "Spacious structured tote designed to carry a 14-inch laptop, notebook, and daily essentials. Finished with reinforced shoulder straps and an interior zippered pocket.",
        material: "Pebbled Full-Grain Cowhide Leather, Cotton Lining",
        fit: "Dimensions: 36cm W x 29cm H x 13cm D",
        care: "Wipe with dry soft cloth; store in dust bag",
        sizes: ["One Size"],
        colors: ["Cognac Brown", "Jet Black", "Taupe"]
    },
    {
        id: "10",
        sku: "LB-AC-010",
        name: "Classic Silver Wristwatch",
        category: "Accessories",
        categoryPage: "accessories",
        subcategory: "Watches",
        price: 125,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 33,
        description: "A minimalist dress watch featuring a scratch-resistant mineral dial, Japanese quartz movement, and interchangeable leather strap. Water resistant up to 3 ATM.",
        material: "316L Brushed Stainless Steel, Genuine Leather Strap",
        fit: "Case Diameter: 38mm — Unisex fit",
        care: "Keep away from strong magnets and hot water",
        sizes: ["38mm", "40mm"],
        colors: ["Silver / Black", "Silver / Brown", "Gold / Tan"]
    },
    {
        id: "11",
        sku: "LB-AC-011",
        name: "Acetate Frame Sunglasses",
        category: "Accessories",
        categoryPage: "accessories",
        subcategory: "Eyewear",
        price: 48,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviews: 24,
        description: "Hand-polished plant-based acetate sunglasses fitted with polarized UV400 lenses to block 100% of harmful UVA and UVB rays while keeping vision crisp.",
        material: "Italian Cellulose Acetate, Polarized UV400 Lenses",
        fit: "Medium universal bridge fit",
        care: "Clean with included microfiber cloth and protective case",
        sizes: ["One Size"],
        colors: ["Tortoiseshell", "Matte Black", "Champagne"]
    },
    {
        id: "12",
        sku: "LB-AC-012",
        name: "Canvas Everyday Backpack",
        category: "Accessories",
        categoryPage: "accessories",
        subcategory: "Bags",
        price: 75,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 37,
        description: "Durable water-resistant heavy canvas backpack with a padded 15-inch laptop sleeve, front quick-access pocket, and ergonomic padded shoulder straps.",
        material: "16oz Waxed Cotton Canvas, Matte Metal Hardware",
        fit: "Capacity: 18L (42cm x 30cm x 14cm)",
        care: "Spot clean with cold water only",
        sizes: ["One Size"],
        colors: ["Charcoal", "Forest Green", "Khaki"]
    },
    {
        id: "13",
        sku: "LB-CL-013",
        name: "Vintage Leather Biker Jacket",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Outerwear",
        price: 185,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 26,
        description: "Supple lambskin-inspired moto jacket finished with asymmetrical silver zippers, snap lapel collar, and a soft quilted satin interior for warmth and edge.",
        material: "100% Premium Lambskin Leather, Viscose Lining",
        fit: "Slim structured fit",
        care: "Professional leather specialist clean only",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Jet Black", "Dark Espresso"]
    },
    {
        id: "14",
        sku: "LB-CL-014",
        name: "Heavyweight Organic White Tee",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Tops & Knitwear",
        price: 35,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 63,
        description: "Our signature 260gsm heavyweight t-shirt made from 100% organic cotton jersey. Non-sheer, softly pre-washed for zero shrinkage, and built with a thick stay-flat collar.",
        material: "100% Organic Cotton (260gsm Heavyweight Jersey)",
        fit: "Boxy relaxed fit",
        care: "Machine wash cold with like colors, tumble dry low",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Pure White", "Washed Black", "Oatmeal"]
    },
    {
        id: "15",
        sku: "LB-CL-015",
        name: "Straight Fit Raw Denim Jeans",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Trousers",
        price: 88,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 44,
        description: "Classic five-pocket straight-leg jeans cut from 13oz Japanese selvedge denim. Designed to mold uniquely to the wearer over time with reinforced copper rivets.",
        material: "99% Cotton Selvedge Denim, 1% Elastane",
        fit: "Mid-rise straight leg",
        care: "Wash inside out in cold water; hang dry",
        sizes: ["29", "30", "31", "32", "34"],
        colors: ["Raw Indigo", "Vintage Wash", "Washed Black"]
    },
    {
        id: "16",
        sku: "LB-CL-016",
        name: "Quilted Lightweight Puffer Jacket",
        category: "Clothing",
        categoryPage: "clothing",
        subcategory: "Outerwear",
        price: 120,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviews: 22,
        description: "Ultra-lightweight insulated puffer jacket packed with recycled thermal fill. Features a wind-resistant matte shell, stand collar, and zippered fleece-lined pockets.",
        material: "100% Recycled Ripstop Nylon, Eco-Down Fill",
        fit: "Regular fit — easy to layer over knitwear",
        care: "Machine wash cold gently, tumble dry low with tennis balls",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Matte Black", "Sage Olive", "Stone"]
    },
    {
        id: "17",
        sku: "LB-FW-017",
        name: "Full-Grain Leather Lace Boots",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Boots",
        price: 160,
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviews: 36,
        description: "Rugged yet refined lace-up heritage boots crafted from oil-tanned full-grain leather with Goodyear-welt inspired stitching and a weather-ready lugged rubber sole.",
        material: "Oil-Tanned Full-Grain Leather, Heavy Lug Outsole",
        fit: "True to size with room for winter socks",
        care: "Brush off dirt and condition with leather balm",
        sizes: ["39", "40", "41", "42", "43", "44"],
        colors: ["Honey Tan", "Dark Brown", "Black"]
    },
    {
        id: "18",
        sku: "LB-FW-018",
        name: "Classic Penny Leather Loafers",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Loafers",
        price: 118,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 31,
        description: "Timeless hand-stitched penny loafers made from polished calfskin leather with a cushioned leather footbed. Effortless transition from smart-casual meetings to evening dinners.",
        material: "100% Polished Calfskin Leather, Stacked Heel",
        fit: "True to size",
        care: "Polish with neutral shoe cream and use shoe trees",
        sizes: ["38", "39", "40", "41", "42", "43"],
        colors: ["Oxblood Brown", "Classic Black", "Walnut"]
    },
    {
        id: "19",
        sku: "LB-FW-019",
        name: "Everyday Canvas Low-Top Shoes",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Sneakers",
        price: 65,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviews: 49,
        description: "Versatile vulcanized canvas low-tops designed with breathable organic cotton twill, metal eyelets, and an upgraded cushioned insole for superior everyday wear.",
        material: "12oz Organic Cotton Canvas, Vulcanized Rubber Sole",
        fit: "Unisex true to size",
        care: "Hand wash gently in cool water, air dry",
        sizes: ["37", "38", "39", "40", "41", "42", "43"],
        colors: ["Burgundy", "Natural Cream", "Black"]
    },
    {
        id: "20",
        sku: "LB-FW-020",
        name: "Suede Tassel Driving Loafers",
        category: "Footwear",
        categoryPage: "footwear",
        subcategory: "Loafers",
        price: 125,
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviews: 27,
        description: "Supple suede loafers accented with artisanal leather tassels and a flexible rubber pebble sole for maximum comfort whether driving or strolling around town.",
        material: "Soft Italian Suede, Flexible Rubber Sole",
        fit: "Comfortable slip-on fit",
        care: "Clean with soft suede brush; avoid heavy rain",
        sizes: ["39", "40", "41", "42", "43", "44"],
        colors: ["Chestnut", "Navy Suede", "Sand"]
    }
];

// Tài khoản mẫu để test nhanh (admin@gmail.com / 123)
var DEFAULT_USERS = [
    {
        id: "USR-ADMIN",
        username: "Admin",
        email: "admin@gmail.com",
        password: "123",
        phone: "+84 123 456 789",
        address: "120 Trang Tien Street, Hoan Kiem, Hanoi"
    }
];

// 2. Đọc & Ghi localStorage (dùng JSON vì localStorage chỉ lưu được chuỗi văn bản)
function readStorage(key, defaultValue) {
    var raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    try {
        return JSON.parse(raw);
    } catch (err) {
        return defaultValue;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
/**
 * Hàm này có tác dụng là để ghi dữ liệu vào LocalStorage, với 2 tham số chính là key nhiệm vụ của key là ghi lại chuỗi đã được đặt tên như là 
 * một quy ước để lưu trữ dữ liệu ví dụ như linh_boutique_users dùng để lưu tài khoản, value có nhiệm vụ là lưu lại cái sự kiện của các nút bấm 
 * như đăng ký, đăng nhập và nó sẽ thường là một mảng hoặc một object
 * tiếp theo gọi tới kho lưu trữ dữ liệu thêm vào đó là 1 lệnh để lưu vào kho lưu trữ. 
 */

// 3. Tìm 1 sản phẩm theo ID (không thấy thì trả món đầu tiên để web không bị lỗi)
function getProductById(id) {
    for (var i = 0; i < productsData.length; i++) {
        if (productsData[i].id === String(id)) {
            return productsData[i];
        }
    }
    return productsData[0];
}

// 4. Quản lý danh sách tài khoản và phiên đang đăng nhập
function getUsers() {
    var list = readStorage("linhboutique_users", DEFAULT_USERS);
    return (Array.isArray(list) && list.length > 0) ? list : DEFAULT_USERS.slice();
}

function saveUsers(list) {
    writeStorage("linhboutique_users", list);
}

function getCurrentUser() {
    return readStorage("linhboutique_current_user", null);
}

function setCurrentUser(user) {
    if (user) {
        writeStorage("linhboutique_current_user", user);
    } else {
        localStorage.removeItem("linhboutique_current_user");
    }
}

// 5. Tạo tên khóa giỏ hàng riêng theo userId (đổi email cũng không bị mất giỏ)
function getCartKey() {
    var user = getCurrentUser();
    if (!user || !user.id) return null;
    return "linhboutique_cart_" + user.id;
}

// 6. Bật hộp thoại Bootstrap nhắc khách đăng nhập (giữ nguyên trang đang xem)
function showLoginModal(message) {
    var ok = confirm(message + "\nPress OK to go to the Login page.");
    if (ok) {
        window.location.href = "login.html";
    }
}
/**
 * Hàm này có tác dụng để báo cho người dùng biết được là mình cần phải đăng nhập thì mới thanh toán và thêm được vào giỏ hàng
 * Hàm này có tham số chính là message, tham số này sẽ được truyền vào khi mà chỉ khi người dùng bấm add to cart mà chưa login 
 * Khi xử lý sự kiện thì nó sẽ được truyền vào 1 đoạn chuỗi có nội dung là nhắc nhở người dùng 
 * Biến ok ở đây có tác tác dụng là tạo ra một thông báo trên trình duyệt, với hàm là confirm để hiển thị 2 lựa chọn có hoặc không
 * Nếu người dùng chọn có thì sẽ chuyển qua trang login để đăng nhập.
 * 
 */
// 7. Các hàm kiểm tra form bằng xử lý chuỗi thuần (không dùng Regex phức tạp)
function isValidEmail(email) {
    email = String(email || "").trim().toLowerCase();

    // Bắt buộc kết thúc bằng "@gmail.com" và có phần tên phía trước
    if (!email.endsWith("@gmail.com")) return false;
    var name = email.replace("@gmail.com", "");
    if (name.length === 0) return false;

    // Duyệt từng ký tự phần tên: chỉ cho phép chữ, số, dấu chấm và gạch dưới
    var allowed = "abcdefghijklmnopqrstuvwxyz0123456789._";
    for (var i = 0; i < name.length; i++) {
        if (allowed.indexOf(name[i]) === -1) return false;
    }
    return true;
}
    //Kiểm tra email hợp lệ bằng cách khi người dùng nhập vào 1 chuỗi kí tự
    // Dòng đầu tiên sẽ trả lại bằng cách xoá hết khoảng trắng 2 đầu và biến tất cả các kí tự từ chữ in hoa về chữ thường
    // Tiếp theo kiểm tra xem email đó có kết thúc với chuỗi kí tự là "@gmail.com" không nêu không thì trả về false và báo lỗi
    // Ở dòng tiếp theo khi nhập mail và form, nếu người dùng nhập mỗi @gmail.com thì code sẽ báo lỗi vì không có kí nào đứng trước @gmail.com
    // Ở đây sử dụng các kí tự từ a đến z từ 0 đến 9 và dấu chấm gạch dưới để kiểm tra
    // Khi vào vòng lặp chạy từ vị trí -1 hay là không có kí tự hợp lệ ở biến 'allowed' thì sẽ trả về giá trị false và báo lỗi!!!


// Chuẩn hóa SĐT: xóa hết dấu cách và đổi đầu "+84" thành "0" (VD: "+84 123 456 789" -> "0123456789")
function normalizePhone(phone) {
    var clean = String(phone || "").trim().replaceAll(" ", "");
    // Tại vì số điện là optional khi mà người dùng đăng kí cho nên việc người dùng không có nhập thì sẽ để là null để tránh bị lỗi
    if (clean.startsWith("+84")) {
        clean = clean.replace("+84", "0");
    }
    return clean;
}
/** Người dùng nhập vào một chuỗi kí tự là số điện thoại, ở đây vì có rất nhiều người hay sử dụng +84 để nhập thì hàm này với mục đích là
 * đảo ngược lại giá trị từ +84 qua kí tự 0
 */


function isValidPhone(phone) {
    phone = normalizePhone(phone);

    // Phải đúng 10 ký tự và bắt đầu bằng số "0"
    if (phone.length !== 10 || phone[0] !== "0") return false;

    // Chỉ cho phép các chữ số từ 0 đến 9
    var digits = "0123456789";
    for (var i = 0; i < phone.length; i++) {
        if (digits.indexOf(phone[i]) === -1) return false;
    }
    return true;
}
/** Hàm này sẽ nhận dữ liệu được làm sạch ở hàm normalizePhone
 * Kiểm tra điện thoại xem có đủ 10 kí tự và kí tự đầu tiên có phải số 0 hay không nếu đúng thì T còn ko pas thì là F
 * Sử dụng biến digits để lưu các kí tự từ 0 - 9
 * Trong vòng lặp này hoạt động như sau, chạy từ kí tự đầu tiên cho đến cuối cùng check xem có kí tự nào không nằm trong chuối 10 kí tự 
 * của biến digits hay không nếu có một kí tự lỗi thì sẽ báo false
*/

// Địa chỉ phải dài ít nhất 5 ký tự và chứa ít nhất 1 chữ cái (chặn nhập số rác như "1" hay "12345")
function isValidAddress(address) {
    var text = String(address || "").trim();
    if (text.length < 5) return false;

// 2. Duyệt từng ký tự: chỉ cần tìm thấy 1 chữ cái trong bảng a-z là cho qua
    var letters = "abcdefghijklmnopqrstuvwxyz";
    for (var i = 0; i < text.length; i++) {
        if (letters.indexOf(text[i]) !== -1) {
            return true;
        }
    }

    // Chạy hết chuỗi toàn số hoặc dấu (VD: "12345") thì báo lỗi
    return false;
}
/** Đầu tiên khai báo 1 biến var và có kiểu dữ liệu là String  
 * Nếu mà trong cái chuỗi đó mà kí tự bé hơn 5 thfi trả về false 
 * Tiếp theo ở đây khai báo 1 biến có chứa toàn bộ chữ cái vì yêu cầu cơ bản và sẽ nâng cấp sau cho nên chỉ cần có 1 chữ cái đi qua là pass
 * Nếu kiểm tra vòng lặp mà phát hiện không có kí tự nào khai báo thì trả về true
 * Nếu cô hỏi muốn 5 kí tự thì thêm 1 biến count = 0;
 * và trong vòng lặp thêm count ++
 * ở ngoài thêm một phần return là count >= 5 là được
*/

// Hiện lỗi đỏ dưới ô nhập nếu có message, hoặc xóa lỗi nếu message rỗng
function showError(fieldId, message) {
    var input = document.getElementById(fieldId);
    var errBox = document.getElementById(fieldId + "-error");
    if (!input || !errBox) return;

    if (message) {
        input.classList.add("is-invalid");
        errBox.innerText = message;
        errBox.style.display = "block";
    } else {
        input.classList.remove("is-invalid");
        errBox.innerText = "";
        errBox.style.display = "";
    }
}

/**
 * Hai tham số chính trong hàm này fieldId và message, hàm này sẽ hoạt động khi mà chỉ khi, người dùng nhập sai nhưng vẫn bấm submit
 * fieldId sẽ được truyền vào id của chính thẻ input mà đang nhập sai đó và đồng thời khi nhập sai tham số message sẽ được truyền vào 1 đoạn
 * chuỗi để phía sau sẽ hiển thị ra chính các cái field mà người dùng nhập vào ví dụ sai mail sẽ có đoạn thông báo là sai mail.
 * Biến input sẽ lưu lại nguyên cả cái thẻ input trên html dựa vào fieldId. Tiếp theo biến errorBox sẽ lấy id mà fieldId đang giữ rồi nối
 * thêm chuỗi cho fielId là "-error" để tìm và lưu lại chính cái thẻ div đang có id đi thêm đuôi -error
 * Dòng kiểm tra điều kiện thứ nhất, tác dụng chính là kiểm tra xem input có đang lưu lại được 1 dòng bị sai hay không và errBox có đang giữ 
 * cái thẻ div nào bị sai hay không. Nó sẽ đi kiểm tra xem trên html có 2 thẻ input và errbox hay, nếu 1 trong 2 bị sai thì sẽ dừng luôn để 
 * tránh crash code
 * Sau khi kiểm tra xong sẽ đến với block kiểm tra về message. Hàm này sẽ kiểm tra message có đang giữ chuỗi báo lỗi nào hay không, nếu có thì 
 * biến input sẽ được thêm class của bootstrap là is-invalid để tô viền chính cái box đang bị sai, sau đó errBox sẽ được gán chuỗi của tham số
 * message và sau đó sẽ được hiển thị ra vì trước đó bootstap chưa nhận được code là phải hiện thị nên dòng này sẽ được hiện thị ra bởi thuộc tính 
 * display 
 * Và trường hợp ngược lại khi kiểm tra mà không thấy message có giá trị chuỗi thông báo lỗi thì sẽ loại bỏ input đi thuộc tính báo viền đỏ,
 * để trông errBox và không hiển thị lỗi
 *
 */


// Hiện khung thông báo đầu form (type: "success" hoặc "danger")
function showAlert(boxId, message, type) {
    var box = document.getElementById(boxId);
    if (!box) return;
    box.className = "alert alert-" + type + " py-2 small";
    box.innerText = message;
}
/**
 * Hàm này có tác dụng hiển thị ra khung tbao trên cùng của các trường nhập vào, hàm này có 3 tham số chính đó chính là boxId dùng để lưu 
 * Id của thẻ div cần được hiển thị ra, message dùng lưu lại những thông báo trạng thái của từng điều kiện, và type sẽ được truyền vào 2 thuộc
 * tính là Success hoặc Danger tuỳ vào người dùng nhập sai hay đúng
 * Biến box này lưu trữ chính cái thẻ có Id mà boxId đang giữ
 * Tiếp là kiểm tra xem box có đang cầm 1 cái thẻ nào không, nếu không có thì dừng luôn tránh việc crash code 
 * Dòng tiếp theo dùng để thay thế thuộc tính đã gán sẵn ở html là thuộc tính d-none thay bằng thuộc tính alert và được nối với type và 
 * thuộc tính giúp cái box thông báo đẹp hơn 
 * Dòng cuối dùng để lưu mesage vào chính cái box sẽ show ra lỗi
 * 
 */