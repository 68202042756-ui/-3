// ฟังก์ชันสร้างภาพขวดเซรั่มจำลองตามสี (จะแสดงอัตโนมัติหากยังไม่ได้วางไฟล์รูปจริงในโฟลเดอร์ images/)
function createBottlePreview(colorHex, labelText) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">
        <defs>
            <linearGradient id="forest" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#dce8c8"/>
                <stop offset="1" stop-color="#8fa878"/>
            </linearGradient>
            <radialGradient id="sunlight">
                <stop offset="0" stop-color="#fff5c2" stop-opacity=".85"/>
                <stop offset="1" stop-color="#fff5c2" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <rect width="400" height="250" fill="url(#forest)"/>
        <circle cx="310" cy="55" r="110" fill="url(#sunlight)"/>
        <path d="M0 220 Q90 170 180 230 T400 205 V250 H0Z" fill="#52734d" opacity=".42"/>
        <path d="M28 0 Q72 34 44 78 Q5 48 28 0 M370 22 Q322 44 347 88 Q390 67 370 22" fill="#456746" opacity=".55"/>
        <circle cx="200" cy="135" r="75" fill="${colorHex}" opacity="0.3"/>
        <rect x="182" y="42" width="36" height="22" rx="4" fill="#2c2c2c"/>
        <rect x="190" y="64" width="20" height="14" fill="#adb5bd"/>
        <rect x="162" y="78" width="76" height="130" rx="18" fill="${colorHex}" stroke="#ffffff" stroke-width="3"/>
        <rect x="170" y="105" width="60" height="75" rx="6" fill="#f7f0dc"/>
        <text x="200" y="135" font-family="sans-serif" font-size="11" font-weight="bold" fill="#222" text-anchor="middle">SEARLOOK</text>
        <text x="200" y="152" font-family="sans-serif" font-size="9" fill="#555" text-anchor="middle">CLEAR SERUM</text>
        <text x="200" y="168" font-family="sans-serif" font-size="9" font-weight="bold" fill="#333" text-anchor="middle">${labelText}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// ข้อมูลเซรั่มบำรุงผมทั้ง 8 สูตร (โหลดจาก LocalStorage หากแอดมินเคยแก้ไขไว้)
const defaultProducts = [
    {
        id: 1,
        name: "SEARLOOK Sakura & Peptide",
        colorCode: "#ff8fa3",
        textColor: "#fff",
        colorName: "สูตรสีชมพู",
        scent: "กลิ่นดอกซากุระหอมหวานละมุน",
        fileName: "image_0_0.png",
        feature: "เนื้อเซรั่มใสโมเลกุลเล็ก ผสานสารสกัดดอกซากุระและเปปไทด์เข้มข้น ซึมเข้าสู่แกนผมทันทีโดยไม่ทิ้งความมัน",
        benefit: "ฟื้นบำรุงเกล็ดผมที่ถูกทำลายจากการทำสี กัดสี และสารเคมี พร้อมเติมโปรตีนให้เส้นผม",
        result: "ผมแห้งเสียแตกปลายกลับมานุ่มชุ่มชื้น มีชีวิตชีวา สัมผัสนุ่มลื่นตั้งแต่ครั้งแรกที่ใช้",
        stockLarge: 50,
        stockSmall: 80
    },
    {
        id: 2,
        name: "SEARLOOK Lavender & Keratin",
        colorCode: "#b197fc",
        textColor: "#fff",
        colorName: "สูตรสีม่วง",
        scent: "กลิ่นลาเวนเดอร์หอมผ่อนคลาย",
        fileName: "image_0_1.png",
        feature: "เนื้อเซรั่มใสเคลือบปกป้องเส้นผม ผสานเคราตินบริสุทธิ์และน้ำมันดอกลาเวนเดอร์",
        benefit: "สร้างฟิล์มบางเบาป้องกันความร้อนจากการไดร์ หนีบ หรือม้วนลอนได้สูง และลดไฟฟ้าสถิต",
        result: "ผมไม่แห้งกรอบจากความร้อน ลดปัญหาผมชี้ฟูระหว่างวัน จัดทรงง่ายอยู่ทรงสวย",
        stockLarge: 45,
        stockSmall: 70
    },
    {
        id: 3,
        name: "SEARLOOK Green Tea & Biotin",
        colorCode: "#38d9a9",
        textColor: "#fff",
        colorName: "สูตรสีเขียว",
        scent: "กลิ่นชาเขียวหอมสดชื่น",
        fileName: "image_0_2.png",
        feature: "เนื้อเซรั่มใสสูตรบางเบาพิเศษ อุดมด้วยสารต้านอนุมูลอิสระจากชาเขียวและไบโอติน",
        benefit: "ช่วยบำรุงรากผมและลดความมันส่วนเกินบนหนังศีรษะ เสริมสร้างความแข็งแรงให้เส้นผมเกิดใหม่",
        result: "ลดการขาดหลุดร่วงขณะหวีและสระ เส้นผมดูหนาแน่นและแข็งแรงขึ้นอย่างต่อเนื่อง",
        stockLarge: 40,
        stockSmall: 65
    },
    {
        id: 4,
        name: "SEARLOOK Argan & Honey",
        colorCode: "#fcc419",
        textColor: "#222",
        colorName: "สูตรสีเหลืองทอง",
        scent: "กลิ่นน้ำผึ้งผสมวานิลลา",
        fileName: "image_0_3.png",
        feature: "เนื้อเซรั่มใสสีทองประกาย ผสานน้ำมันอาร์แกนออร์แกนิกและสารสกัดน้ำผึ้งป่า",
        benefit: "เติมวิตามินอีและกรดไขมันจำเป็นเข้าเคลือบปิดเกล็ดผมที่หยาบกระด้างให้เรียบเนียน",
        result: "เส้นผมเปล่งประกายเงางามมีออร่า ทิ้งตัวสลวยมีน้ำหนัก ไม่แห้งฟูไร้น้ำหนัก",
        stockLarge: 60,
        stockSmall: 90
    },
    {
        id: 5,
        name: "SEARLOOK Sea Salt & Hyaluronic",
        colorCode: "#4dabf7",
        textColor: "#fff",
        colorName: "สูตรสีฟ้า",
        scent: "กลิ่นเฟรชอควาเย็นสดชื่น",
        fileName: "image_0_4.png",
        feature: "เนื้อเซรั่มใสสูตรวอเตอร์เบส ผสานไฮยาลูรอนิกแอซิดและแร่ธาตุจากน้ำทะเลลึก",
        benefit: "กักเก็บความชุ่มชื้นไว้ในแกนผมได้ยาวนาน เหมาะสำหรับผมที่ขาดน้ำและตากแดดบ่อย",
        result: "ผมนุ่มเด้งดูอิ่มน้ำตลอดวัน ลดอาการผมแห้งกรอบและหยาบกระด้าง",
        stockLarge: 35,
        stockSmall: 60
    },
    {
        id: 6,
        name: "SEARLOOK Peach & Vitamin E",
        colorCode: "#ffa94d",
        textColor: "#fff",
        colorName: "สูตรสีส้มพีช",
        scent: "กลิ่นพีชหอมหวานอมเปรี้ยว",
        fileName: "image_0_5.png",
        feature: "เนื้อเซรั่มใสผสานสารสกัดลูกพีชญี่ปุ่นและวิตามินอีเข้มข้น พร้อมสารกรองรังสี UV",
        benefit: "ช่วยล็อกเม็ดสีผมและปกป้องเส้นผมจากแสงแดดและมลภาวะที่ทำให้สีผมซีดจาง",
        result: "สีผมสวยสดชัดติดทนนาน ไม่เฟดเหลืองหรือหม่นหมอง ผมนุ่มหอมกลิ่นพีชติดทน",
        stockLarge: 40,
        stockSmall: 75
    },
    {
        id: 7,
        name: "SEARLOOK Coconut & Silk Protein",
        colorCode: "#dee2e6",
        textColor: "#222",
        colorName: "สูตรสีขาวมุก",
        scent: "กลิ่นมะพร้าวอ่อนหอมละมุน",
        fileName: "image_0_6.png",
        feature: "เนื้อเซรั่มใสบริสุทธิ์ ผสานโปรตีนรังไหมและสารสกัดน้ำมันมะพร้าวสกัดเย็น",
        benefit: "ปรับสภาพเส้นผมที่พันกันง่ายให้เรียบลื่น ลดแรงเสียดทานขณะแปรงผม",
        result: "ผมเรียงเส้นตรงสวยดุจแพรไหม หวีง่ายไม่พันกัน ลดปัญหาผมขาดจากการดึงรั้ง",
        stockLarge: 55,
        stockSmall: 85
    },
    {
        id: 8,
        name: "SEARLOOK Pomegranate & Ginseng",
        colorCode: "#fa5252",
        textColor: "#fff",
        colorName: "สูตรสีแดงทับทิม",
        scent: "กลิ่นทับทิมหอมหรูหรา",
        fileName: "image_0_7.png",
        feature: "เนื้อเซรั่มใสเข้มข้น ผสานสารสกัดทับทิมแดงและโสมเกาหลี",
        benefit: "ฟื้นฟูโครงสร้างเส้นผมที่เปราะบางและอ่อนแอจากการดัด ยืด หรือฟอกสีซ้ำซ้อน",
        result: "เส้นผมกลับมามีความยืดหยุ่น ไม่เปราะหักง่าย ดูสุขภาพดีมีวอลลุ่ม",
        stockLarge: 30,
        stockSmall: 50
    }
];

let products = JSON.parse(localStorage.getItem('searlook_products')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('searlook_orders')) || [];
let cart = [];
let isCouponApplied = false;
const SHIPPING_FEE = 45;

// บันทึกข้อมูลลง LocalStorage
function saveData() {
    localStorage.setItem('searlook_products', JSON.stringify(products));
    localStorage.setItem('searlook_orders', JSON.stringify(orders));
}

// แสดงรายการสินค้าทั้ง 8 สูตรบนหน้าเว็บ
function renderProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = products.map(product => {
        const fallbackImg = createBottlePreview(product.colorCode, product.colorName);
        return `
        <div class="product-card" style="border-top-color: ${product.colorCode}">
            <div>
                <div class="product-image-box">
                    <img src="${product.fileName}" alt="${product.name}" onerror="this.onerror=null; this.src='${fallbackImg}';">
                    <span class="file-tag">ไฟล์: ${product.fileName}</span>
                </div>
                <div class="badge-row">
                    <span class="badge" style="background-color: ${product.colorCode}; color: ${product.textColor}">${product.colorName}</span>
                    <span class="stock-info">คงเหลือ: ใหญ่ ${product.stockLarge} | เล็ก ${product.stockSmall}</span>
                </div>
                <h3>${product.name}</h3>
                <p class="scent">🌸 ${product.scent}</p>
                
                <div class="spec-box">
                    <p><span class="spec-label">✨ คุณสมบัติ:</span> ${product.feature}</p>
                    <p><span class="spec-label">🌿 สรรพคุณ:</span> ${product.benefit}</p>
                    <p><span class="spec-label">💫 ผลลัพธ์:</span> ${product.result}</p>
                </div>
            </div>

            <div class="size-selector">
                <button class="btn-buy btn-large" ${product.stockLarge <= 0 ? 'disabled' : ''} 
                    onclick="addToCart(${product.id}, 'large')">
                    ${product.stockLarge > 0 ? 'ขวดใหญ่ 150ml - 199฿ (แถมหวี 1 ชิ้น)' : 'ขวดใหญ่ 150ml - สินค้าหมด'}
                </button>
                <button class="btn-buy btn-small" ${product.stockSmall <= 0 ? 'disabled' : ''} 
                    onclick="addToCart(${product.id}, 'small')">
                    ${product.stockSmall > 0 ? 'ขวดเล็ก 50ml - 99฿ (แถมหวี 1 ชิ้น)' : 'ขวดเล็ก 50ml - สินค้าหมด'}
                </button>
            </div>
        </div>
        `;
    }).join('');

    productList.querySelectorAll('.product-image-box img').forEach(image => {
        image.addEventListener('click', () => openImageViewer(image.src, image.alt));
    });

    populatePromoSelects();
}

function openImageViewer(imageSrc, imageAlt) {
    document.getElementById('image-viewer-img').src = imageSrc;
    document.getElementById('image-viewer-img').alt = imageAlt;
    document.getElementById('image-viewer-caption').textContent = imageAlt;
    document.getElementById('image-viewer').style.display = 'flex';
}

function closeImageViewer() {
    document.getElementById('image-viewer').style.display = 'none';
    document.getElementById('image-viewer-img').removeAttribute('src');
}

// เติมตัวเลือกสูตรในกล่องโปรโมชั่นลูกค้าใหม่ 1 แถม 1
function populatePromoSelects() {
    const largeSelect = document.getElementById('promo-large-select');
    const smallSelect = document.getElementById('promo-small-select');
    
    largeSelect.innerHTML = products.map(p => 
        `<option value="${p.id}">ขวดใหญ่ 150ml: ${p.colorName} (${p.name})</option>`
    ).join('');
    
    smallSelect.innerHTML = products.map(p => 
        `<option value="${p.id}">แถมขวดเล็ก 50ml: ${p.colorName} (${p.name})</option>`
    ).join('');
}

// เพิ่มสินค้าเดี่ยวลงตะกร้า
function addToCart(productId, size) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (size === 'large') {
        cart.push({
            type: 'single',
            productId: product.id,
            size: 'large',
            name: `${product.name} (${product.colorName})`,
            variant: 'ขวดใหญ่ 150ml (แถมหวี 1 ชิ้น)',
            price: 199
        });
    } else {
        cart.push({
            type: 'single',
            productId: product.id,
            size: 'small',
            name: `${product.name} (${product.colorName})`,
            variant: 'ขวดเล็ก 50ml (แถมหวี 1 ชิ้น)',
            price: 99
        });
    }
    updateCartUI();
}

// เพิ่มชุดโปรโมชั่นลูกค้าใหม่ 1 แถม 1
function addNewCustomerPromo() {
    const status = document.getElementById('customer-status').value;
    if (status !== 'new') {
        alert("โปรโมชั่น 1 แถม 1 สำหรับ 'ลูกค้าใหม่' เท่านั้น");
        return;
    }

    const largeId = parseInt(document.getElementById('promo-large-select').value);
    const smallId = parseInt(document.getElementById('promo-small-select').value);
    const largeProd = products.find(p => p.id === largeId);
    const smallProd = products.find(p => p.id === smallId);

    cart.push({
        type: 'promo1get1',
        largeId: largeId,
        smallId: smallId,
        name: `โปรลูกค้าใหม่ 1 แถม 1`,
        variant: `ขวดใหญ่ 150 ml: ${largeProd.colorName} + ขวดเล็ก 50 ml ฟรี: ${smallProd.colorName} + หวี 2 อัน`,
        price: 199
    });
    updateCartUI();
}

// ลบรายการออกจากตะกร้า
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// เปิด-ปิดตะกร้าสินค้า
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// ใช้คูปองส่วนลด 30 บาท
function applyCoupon() {
    const code = document.getElementById('coupon-code').value.trim().toUpperCase();
    const msg = document.getElementById('coupon-msg');
    if (code === "SEARLOOK30" || code === "30") {
        isCouponApplied = true;
        msg.style.color = "green";
        msg.innerText = "✓ ใช้คูปองส่วนลด 30 บาทสำเร็จ!";
    } else {
        isCouponApplied = false;
        msg.style.color = "red";
        msg.innerText = "✕ โค้ดไม่ถูกต้อง (ใช้โค้ด: SEARLOOK30)";
    }
    calculateTotal();
}

// อัปเดต UI ตะกร้า
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItemsContainer = document.getElementById('cart-items');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p style='text-align:center; color:#888; padding:15px;'>ยังไม่มีสินค้าในตะกร้า</p>";
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small style="color:#555;">${item.variant}</small>
                </div>
                <div>
                    <strong>${item.price}฿</strong>
                    <span class="remove-item" onclick="removeFromCart(${index})">ลบ</span>
                </div>
            </div>
        `).join('');
    }
    calculateTotal();
}

// คำนวณยอดชำระทั้งหมด
function calculateTotal() {
    const status = document.getElementById('customer-status').value;
    const promoBox = document.getElementById('new-promo-box');
    promoBox.style.display = status === 'new' ? 'block' : 'none';

    let subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    let newCustomerDiscount = 0;
    let couponDiscount = 0;

    // ส่วนลดลูกค้าใหม่ 39%
    if (status === 'new' && subtotal > 0) {
        newCustomerDiscount = Math.round(subtotal * 0.39);
        document.getElementById('new-discount-row').style.display = 'flex';
        document.getElementById('new-discount').innerText = `-${newCustomerDiscount} บาท`;
    } else {
        document.getElementById('new-discount-row').style.display = 'none';
    }

    // คูปองส่วนลด 30 บาท
    if (isCouponApplied && subtotal > 0) {
        couponDiscount = 30;
        document.getElementById('coupon-discount-row').style.display = 'flex';
    } else {
        document.getElementById('coupon-discount-row').style.display = 'none';
    }

    let shipping = subtotal > 0 ? SHIPPING_FEE : 0;
    let finalTotal = subtotal - newCustomerDiscount - couponDiscount + shipping;
    if (finalTotal < 0) finalTotal = 0;

    document.getElementById('subtotal').innerText = `${subtotal} บาท`;
    document.getElementById('shipping-cost').innerText = `${shipping} บาท`;
    document.getElementById('final-total').innerText = `${finalTotal} บาท`;
}

// ยืนยันการสั่งซื้อและส่งข้อมูลเข้าหลังบ้านแอดมิน
function checkout() {
    if (cart.length === 0) {
        alert("กรุณาเลือกสินค้าลงตะกร้าก่อนสั่งซื้อ");
        return;
    }

    const custName = document.getElementById('cust-name').value.trim();
    const custPhone = document.getElementById('cust-phone').value.trim();
    const custAddress = document.getElementById('cust-address').value.trim();

    if (!custName || !custPhone || !custAddress) {
        alert("กรุณากรอกชื่อ เบอร์โทรศัพท์ และที่อยู่จัดส่งให้ครบถ้วน");
        return;
    }

    // ตัดสต็อกสินค้า
    cart.forEach(item => {
        if (item.type === 'single') {
            const prod = products.find(p => p.id === item.productId);
            if (prod) {
                if (item.size === 'large' && prod.stockLarge > 0) prod.stockLarge--;
                if (item.size === 'small' && prod.stockSmall > 0) prod.stockSmall--;
            }
        } else if (item.type === 'promo1get1') {
            const largeProd = products.find(p => p.id === item.largeId);
            const smallProd = products.find(p => p.id === item.smallId);
            if (largeProd && largeProd.stockLarge > 0) largeProd.stockLarge--;
            if (smallProd && smallProd.stockSmall > 0) smallProd.stockSmall--;
        }
    });

    const statusText = document.getElementById('customer-status').value === 'new' ? 'ลูกค้าใหม่ (ลด 39%)' : 'ลูกค้าประจำ';
    const finalTotal = document.getElementById('final-total').innerText;

    // สร้างออเดอร์ใหม่
    const newOrder = {
        orderId: 'SL-' + Date.now().toString().slice(-6),
        date: new Date().toLocaleString('th-TH'),
        customerName: custName,
        phone: custPhone,
        address: custAddress,
        customerType: statusText,
        items: [...cart],
        total: finalTotal,
        orderStatus: 'รอดำเนินการ'
    };

    orders.unshift(newOrder);
    saveData();
    renderProducts();

    alert(`สั่งซื้อสำเร็จ!\nรหัสคำสั่งซื้อ: ${newOrder.orderId}\nยอดชำระสุทธิ: ${finalTotal}`);

    // รีเซ็ตตะกร้า
    cart = [];
    isCouponApplied = false;
    document.getElementById('coupon-code').value = "";
    document.getElementById('coupon-msg').innerText = "";
    document.getElementById('cust-name').value = "";
    document.getElementById('cust-phone').value = "";
    document.getElementById('cust-address').value = "";
    updateCartUI();
    toggleCart();
}

/* ==================== ระบบแอดมิน (ADMIN PANEL) ==================== */

function openAdminModal() {
    document.getElementById('admin-modal').style.display = 'flex';
}

function closeAdminModal() {
    document.getElementById('admin-modal').style.display = 'none';
}

function loginAdmin() {
    const pass = document.getElementById('admin-password').value;
    if (pass === '1234') {
        document.getElementById('admin-login-section').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';
        renderAdminOrders();
        renderAdminProducts();
    } else {
        alert("รหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง");
    }
}

function switchAdminTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.getElementById('tab-orders').style.display = tabName === 'orders' ? 'block' : 'none';
    document.getElementById('tab-products').style.display = tabName === 'products' ? 'block' : 'none';
}

// แสดงรายการคำสั่งซื้อในหน้าแอดมิน
function renderAdminOrders() {
    document.getElementById('order-count').innerText = orders.length;
    const container = document.getElementById('admin-order-list');

    if (orders.length === 0) {
        container.innerHTML = "<p style='text-align:center; color:#888; padding:20px;'>ยังไม่มีคำสั่งซื้อเข้ามาในระบบ</p>";
        return;
    }

    container.innerHTML = orders.map((order, index) => `
        <div class="order-card">
            <div class="order-header">
                <span>ออเดอร์ #${order.orderId} (${order.date})</span>
                <span class="status-badge ${order.orderStatus === 'จัดส่งแล้ว' ? 'shipped' : ''}">${order.orderStatus}</span>
            </div>
            <p><strong>ลูกค้า:</strong> ${order.customerName} | <strong>โทร:</strong> ${order.phone} (${order.customerType})</p>
            <p><strong>ที่อยู่:</strong> ${order.address}</p>
            <div style="margin: 8px 0; padding: 8px; background:#fff; border-radius:6px; font-size:0.88rem;">
                ${order.items.map(i => `• ${i.name} - ${i.variant} (${i.price}฿)`).join('<br>')}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                <strong>ยอดสุทธิ: ${order.total}</strong>
                <div>
                    ${order.orderStatus !== 'จัดส่งแล้ว' ? 
                        `<button onclick="markOrderShipped(${index})" style="background:#2b8a3e; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer;">✓ ยืนยันจัดส่งแล้ว</button>` : ''}
                    <button onclick="deleteOrder(${index})" style="background:#e03131; color:#fff; border:none; padding:6px 10px; border-radius:6px; cursor:pointer; margin-left:5px;">ลบ</button>
                </div>
            </div>
        </div>
    `).join('');
}

function markOrderShipped(index) {
    orders[index].orderStatus = 'จัดส่งแล้ว';
    saveData();
    renderAdminOrders();
}

function deleteOrder(index) {
    if (confirm("ต้องการลบรายการสั่งซื้อนี้ใช่หรือไม่?")) {
        orders.splice(index, 1);
        saveData();
        renderAdminOrders();
    }
}

// แสดงรายการจัดการสต็อกและชื่อไฟล์รูปในหน้าแอดมิน
function renderAdminProducts() {
    const container = document.getElementById('admin-product-list');
    container.innerHTML = products.map((p, index) => `
        <div class="admin-product-row">
            <div style="flex:1; min-width:200px;">
                <strong>${p.colorName}: ${p.name}</strong><br>
                <small style="color:#666;">ไฟล์รูป: ${p.fileName}</small>
            </div>
            <div>
                <label>สต็อกใหญ่: </label>
                <input type="number" value="${p.stockLarge}" onchange="updateStock(${index}, 'large', this.value)">
            </div>
            <div>
                <label>สต็อกเล็ก: </label>
                <input type="number" value="${p.stockSmall}" onchange="updateStock(${index}, 'small', this.value)">
            </div>
        </div>
    `).join('');
}

function updateStock(index, size, value) {
    const qty = parseInt(value) || 0;
    if (size === 'large') products[index].stockLarge = qty;
    if (size === 'small') products[index].stockSmall = qty;
    saveData();
    renderProducts();
}

const mouseLeaf = document.getElementById('mouse-leaf');
if (mouseLeaf && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', event => {
        mouseLeaf.style.setProperty('--pointer-x', `${event.clientX}px`);
        mouseLeaf.style.setProperty('--pointer-y', `${event.clientY}px`);
        mouseLeaf.classList.add('is-visible');
    });
    document.addEventListener('pointerleave', () => mouseLeaf.classList.remove('is-visible'));
}

const imageViewer = document.getElementById('image-viewer');
imageViewer.addEventListener('click', event => {
    if (event.target === imageViewer || event.target.id === 'image-viewer-close') {
        closeImageViewer();
    }
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeImageViewer();
});

// เริ่มต้นทำงานเมื่อโหลดหน้าเว็บ
renderProducts();
updateCartUI();