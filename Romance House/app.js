/* =========================================================================
   ROMANCE HOUSE - APP.JS
   Data Produk, Mini Cake Flavors, Add Ons, Keranjang, WA & Nota Pembayaran
   ========================================================================= */

const STORAGE_CART_KEY = "romance_house_cart_v1";
const STORAGE_ORDERS_KEY = "romance_house_orders_v1";

const ROMANCE_WA_CONFIG = {
  phone: "6282136793126", //
  storeName: "Romance House",
  tagline: "Made to Celebrate, Given with Love."
};

const MINI_CAKE_FLAVORS = [
  "Dark Cherry Forest",
  "Cookies and Cream",
  "Mon Chizu",
  "Lychee Blush",
  "Berrychoco",
  "Blueberry Cremia",
  "Mochamissu",
  "Strawberry Milk",
  "Choco Truffle",
  "Matcha Berry"
];

const PRODUCTS = [
  // ================= VARIAN SWEET =================
  {
    id: "sweet-whole-small",
    name: "Whole Cake Small",
    collection: "sweet",
    category: "whole-cake",
    size: "⌀ 14cm",
    price: 350000,
    image: 'https://images.pexels.com/photos/9405268/pexels-photo-9405268.jpeg?cs=srgb&dl=pexels-jill-wellington-1638660-9405268.jpg&fm=jpg',
    description: "Custom birthday cake ukuran compact ⌀ 14cm dengan desain personal sesuai tema dan cerita perayaanmu.",
    isDimsum: false
  },
  {
    id: "sweet-whole-medium",
    name: "Whole Cake Medium",
    collection: "sweet",
    category: "whole-cake",
    size: "⌀ 18cm",
    price: 400000,
    image: 'https://images.pexels.com/photos/18140854/pexels-photo-18140854.jpeg?cs=srgb&dl=pexels-pixelperfectmom-18140854.jpg&fm=jpg',
    description: "Custom birthday cake favorit ukuran ⌀ 18cm yang pas untuk kejutan ulang tahun hangat bersama orang terdekat.",
    isDimsum: false
  },
  {
    id: "sweet-whole-large",
    name: "Whole Cake Large",
    collection: "sweet",
    category: "whole-cake",
    size: "⌀ 20cm",
    price: 450000,
    image: 'https://images.pexels.com/photos/33100289/pexels-photo-33100289.jpeg?cs=srgb&dl=pexels-buselliyy-33100289.jpg&fm=jpg',
    description: "Custom birthday cake ukuran ⌀ 20cm dengan ruang dekorasi lebih luas untuk detail ucapan dan tema spesial.",
    isDimsum: false
  },
  {
    id: "sweet-whole-xxl",
    name: "Whole Cake XXL",
    collection: "sweet",
    category: "whole-cake",
    size: "⌀ 26cm",
    price: 600000,
    image: 'https://images.pexels.com/photos/16369857/pexels-photo-16369857.jpeg?cs=srgb&dl=pexels-panditwiguna-16369857.jpg&fm=jpg',
    description: "Custom birthday cake ukuran besar ⌀ 26cm untuk acara kumpul ramai yang lebih meriah.",
    isDimsum: false
  },
  {
    id: "sweet-two-tier-tigr",
    name: "2 Tier Cake TIGR",
    collection: "sweet",
    category: "whole-cake",
    size: "16cm dan 14cm",
    price: 475000,
    image: 'https://images.pexels.com/photos/34833097/pexels-photo-34833097.jpeg?cs=srgb&dl=pexels-aryapandusedjati-2486819-34833097.jpg&fm=jpg',
    description: "Kue bertingkat dua warna putih/pink dengan dekorasi bunga nuansa pink.",
    isDimsum: false
  },
  {
    id: "sweet-two-tier-tirb",
    name: "2 Tier Cake TIRB",
    collection: "sweet",
    category: "whole-cake",
    size: "16cm dan 14cm • Best Selling",
    price: 460000,
    image: 'https://images.pexels.com/photos/32401051/pexels-photo-32401051.jpeg?cs=srgb&dl=pexels-emre-ozyemisci-2152378704-32401051.jpg&fm=jpg',
    description: "Kue bertingkat dua nuansa pink dengan aksen pita dan bunga, bertanda Best Selling.",
    isDimsum: false
  },
  {
    id: "sweet-two-tier-tisb",
    name: "2 Tier Cake TISB",
    collection: "sweet",
    category: "whole-cake",
    size: "16cm dan 14cm",
    price: 525000,
    image: 'https://images.pexels.com/photos/5610353/pexels-photo-5610353.jpeg?cs=srgb&dl=pexels-jonathanborba-5610353.jpg&fm=jpg',
    description: "Kue bertingkat dua nuansa pastel/ungu muda dengan topping buah beri/stroberi di atas, bunga, dan papan ucapan.",
    isDimsum: false
  },
  {
    id: "sweet-two-tier-tioc",
    name: "2 Tier Cake TIOC",
    collection: "sweet",
    category: "whole-cake",
    size: "16cm dan 14cm • Best Selling",
    price: 475000,
    image: 'https://images.pexels.com/photos/8286225/pexels-photo-8286225.jpeg?cs=srgb&dl=pexels-fadime-demirtas-42037863-8286225.jpg&fm=jpg',
    description: "Kue bertingkat dua warna putih dengan dekorasi bunga anggrek/ungu-magenta, bertanda Best Selling.",
    isDimsum: false
  },
  {
    id: "sweet-monogram-1",
    name: "Whole Cake Monogram 1 Huruf",
    collection: "sweet",
    category: "whole-cake",
    size: "1 Huruf Custom",
    price: 350000,
    image: 'https://images.pexels.com/photos/33100289/pexels-photo-33100289.jpeg?cs=srgb&dl=pexels-buselliyy-33100289.jpg&fm=jpg',
    description: "Kue berbentuk 1 huruf inisial custom yang personal dan estetik untuk momen ulang tahun maupun kejutan.",
    isDimsum: false
  },
  {
    id: "sweet-monogram-2",
    name: "Whole Cake Monogram 2 Huruf",
    collection: "sweet",
    category: "whole-cake",
    size: "2 Huruf Custom",
    price: 600000,
    image: 'https://images.pexels.com/photos/9405268/pexels-photo-9405268.jpeg?cs=srgb&dl=pexels-jill-wellington-1638660-9405268.jpg&fm=jpg',
    description: "Kue berbentuk 2 huruf inisial custom untuk merayakan ulang tahun, pasangan, atau momen spesial dua tokoh.",
    isDimsum: false
  },
  {
    id: "sweet-brownies-l",
    name: "Fudgy Brownies L Mix Topping",
    collection: "sweet",
    category: "brownies-cheese",
    size: "15 potong • 20x10cm",
    price: 250000,
    image: 'https://images.pexels.com/photos/11992408/pexels-photo-11992408.jpeg?cs=srgb&dl=pexels-claudio-rocha-13633618-11992408.jpg&fm=jpg',
    description: "Fudgy brownies nyoklat pekat dengan pilihan mix topping dan 15 potong rapi berukuran 20x10cm.",
    isDimsum: false
  },
  {
    id: "sweet-brownies-xl",
    name: "Fudgy Brownies XL Mix Topping",
    collection: "sweet",
    category: "brownies-cheese",
    size: "25 potong • 20x20cm",
    price: 320000,
    image: 'https://images.pexels.com/photos/12364897/pexels-photo-12364897.jpeg?cs=srgb&dl=pexels-thongtran95-12364897.jpg&fm=jpg',
    description: "Fudgy brownies ukuran besar 20x20cm isi 25 potong dengan aneka mix topping untuk berbagi lebih banyak.",
    isDimsum: false
  },
  {
    id: "sweet-bcc-brownie",
    name: "Burn Cheese Cake Brownie",
    collection: "sweet",
    category: "brownies-cheese",
    size: "⌀ 18cm",
    price: 125000,
    image: 'https://images.pexels.com/photos/6607317/pexels-photo-6607317.jpeg?cs=srgb&dl=pexels-geraud-pfeiffer-6607317.jpg&fm=jpg',
    description: "Perpaduan burnt cheesecake creamy dan lapisan fudgy brownie ukuran ⌀ 18cm yang rich dan memanjakan.",
    isDimsum: false
  },
  {
    id: "sweet-bcc",
    name: "Burn Cheese Cake",
    collection: "sweet",
    category: "brownies-cheese",
    size: "⌀ 18cm",
    price: 125000,
    image: 'https://images.pexels.com/photos/25746356/pexels-photo-25746356.jpeg?cs=srgb&dl=pexels-mlkbnl-25746356.jpg&fm=jpg',
    description: "Burnt cheesecake lembut dengan bagian atas karamel panggang khas ukuran ⌀ 18cm.",
    isDimsum: false
  },
  {
    id: "sweet-mini-cake-7cm",
    name: "Signature Mini Cakes",
    collection: "sweet",
    category: "brownies-cheese",
    size: "Size 7cm",
    price: 45000,
    image: 'https://images.pexels.com/photos/11675722/pexels-photo-11675722.jpeg?cs=srgb&dl=pexels-jankao-11675722.jpg&fm=jpg',
    description: "Varian rasa (7cm): Dark Cherry Forest, Cookies and Cream, Mon Chizu, Lychee Blush, Berrychoco, Blueberry Cremia, Mochamissu, Strawberry Milk, Choco Truffle, Matcha Berry.",
    isDimsum: false,
    isMiniCake: true
  },
  {
    id: "sweet-gift-set-4",
    name: "Gift Set Mini Cake — Set 4",
    collection: "sweet",
    category: "brownies-cheese",
    size: "Set 4 (Min. 4 pcs • 7cm)",
    price: 165000,
    image: 'https://images.pexels.com/photos/7966513/pexels-photo-7966513.jpeg?cs=srgb&dl=pexels-felicity-tai-7966513.jpg&fm=jpg',
    description: "Signature Mini Cakes dalam box, pilih rasa sesuai keinginan, dikemas cantik dengan pita, free lettering ucapan, free lilin dan pisau, minimal set 4 pcs.",
    isDimsum: false,
    isGiftSet: true
  },
  {
    id: "sweet-gift-set-6",
    name: "Gift Set Mini Cake — Set 6",
    collection: "sweet",
    category: "brownies-cheese",
    size: "Set 6 (6 pcs • 7cm)",
    price: 220000,
    image: 'https://images.pexels.com/photos/3983706/pexels-photo-3983706.jpeg?cs=srgb&dl=pexels-gustavo-fring-3983706.jpg&fm=jpg',
    description: "Signature Mini Cakes dalam box, pilih rasa sesuai keinginan, dikemas cantik dengan pita, free lettering ucapan, free lilin dan pisau.",
    isDimsum: false,
    isGiftSet: true
  },
  {
    id: "sweet-gift-set-7",
    name: "Gift Set Mini Cake — Set 7",
    collection: "sweet",
    category: "brownies-cheese",
    size: "Set 7 (7 pcs • 7cm)",
    price: 250000,
    image: 'https://images.pexels.com/photos/7552580/pexels-photo-7552580.jpeg?cs=srgb&dl=pexels-anna-nekrashevich-7552580.jpg&fm=jpg',
    description: "Signature Mini Cakes dalam box, pilih rasa sesuai keinginan, dikemas cantik dengan pita, free lettering ucapan, free lilin dan pisau.",
    isDimsum: false,
    isGiftSet: true
  },
  {
    id: "sweet-gift-set-9",
    name: "Gift Set Mini Cake — Set 9",
    collection: "sweet",
    category: "brownies-cheese",
    size: "Set 9 (9 pcs • 7cm • Free Transparent Box)",
    price: 310000,
    image: 'https://images.pexels.com/photos/14275716/pexels-photo-14275716.jpeg?cs=srgb&dl=pexels-olenka-pasichnyk-325097313-14275716.jpg&fm=jpg',
    description: "Signature Mini Cakes dalam box, free transparent box, pilih rasa sesuai keinginan, dikemas cantik dengan pita, free lettering ucapan, free lilin dan pisau.",
    isDimsum: false,
    isGiftSet: true
  },
  {
    id: "sweet-addon-transparent-box",
    name: "Add On: Transparent Box",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 Box",
    price: 10000,
    image: 'https://images.pexels.com/photos/20586597/pexels-photo-20586597.jpeg?cs=srgb&dl=pexels-ali-dashti-506667798-20586597.jpg&fm=jpg',
    description: "Add On kemasan kotak transparan.",
    isDimsum: false
  },
  {
    id: "sweet-addon-choco-plate",
    name: "Add On: Lempengan Cokelat",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 10000,
    image: 'https://images.pexels.com/photos/6167345/pexels-photo-6167345.jpeg?cs=srgb&dl=pexels-vie-studio-6167345.jpg&fm=jpg',
    description: "Add On lempengan cokelat dekorasi kue.",
    isDimsum: false
  },
  {
    id: "sweet-addon-strawberry",
    name: "Add On: Strawberry",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 3000,
    image: 'https://images.pexels.com/photos/6594990/pexels-photo-6594990.jpeg?cs=srgb&dl=pexels-roman-odintsov-6594990.jpg&fm=jpg',
    description: "Add On topping buah strawberry (Rp 3.000/pcs).",
    isDimsum: false
  },
  {
    id: "sweet-addon-cherry",
    name: "Add On: Cherry",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 3000,
    image: 'https://images.pexels.com/photos/4772846/pexels-photo-4772846.jpeg?cs=srgb&dl=pexels-n-voitkevich-4772846.jpg&fm=jpg',
    description: "Add On topping buah cherry (Rp 3.000/pcs).",
    isDimsum: false
  },
  {
    id: "sweet-addon-number-candle",
    name: "Add On: Lilin Angka",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 8000,
    image: 'https://images.pexels.com/photos/7826291/pexels-photo-7826291.jpeg?cs=srgb&dl=pexels-n-voitkevich-7826291.jpg&fm=jpg',
    description: "Add On lilin angka (Rp 8.000/pcs).",
    isDimsum: false
  },
  {
    id: "sweet-addon-gold-candle",
    name: "Add On: Lilin Gold Panjang",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 6000,
    image: 'https://images.pexels.com/photos/7826291/pexels-photo-7826291.jpeg?cs=srgb&dl=pexels-n-voitkevich-7826291.jpg&fm=jpg',
    description: "Add On lilin gold panjang (Rp 6.000/pcs).",
    isDimsum: false
  },
  {
    id: "sweet-addon-acrylic-topper",
    name: "Add On: Acrylic Topper “Happy Birthday”",
    collection: "sweet",
    category: "brownies-cheese",
    size: "1 pcs",
    price: 10000,
    image: 'https://images.pexels.com/photos/8286225/pexels-photo-8286225.jpeg?cs=srgb&dl=pexels-fadime-demirtas-42037863-8286225.jpg&fm=jpg',
    description: "Add On acrylic topper bertuliskan “Happy Birthday”.",
    isDimsum: false
  },

  // ================= VARIAN SAVORY =================
  {
    id: "savory-dimsum-love",
    name: "Dimsum Cake Love",
    collection: "savory",
    category: "dimsum",
    size: "10 pcs",
    price: 70000,
    image: 'Romance House/images/dimsum-love.png',
    description: "Susunan dimsum gurih berbentuk hati isi 10 pcs untuk kejutan ulang tahun anti-mainstream.",
    isDimsum: true
  },
  {
    id: "savory-dimsum-premium",
    name: "Dimsum Cake Premium",
    collection: "savory",
    category: "dimsum",
    size: "16 pcs",
    price: 95000,
    image: 'Romance House/images/dimsum-premium.png',
    description: "Kreasi dimsum cake isi 16 pcs dengan tampilan meriah dan rasa gurih yang pas untuk perayaan.",
    isDimsum: true
  },
  {
    id: "savory-dimsum-bulat",
    name: "Dimsum Cake Bulat",
    collection: "savory",
    category: "dimsum",
    size: "19 pcs",
    price: 115000,
    image: 'images: c:\Users\ASUS\AppData\Local\Packages\Microsoft.Windows.ShellExperienceHost_cw5n1h2txyewy\TempState\dimsum-cake_compressed.jpg',
    description: "Dimsum cake formasi bulat isi 19 pcs yang siap disantap bersama teman atau keluarga.",
    isDimsum: true
  },
  {
    id: "savory-salted-egg",
    name: "Salted Egg Chicken 'Cake'",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 95000,
    image: 'images: c:\Users\ASUS\AppData\Local\Packages\Microsoft.Windows.ShellExperienceHost_cw5n1h2txyewy\TempState\salted-egg-chicken_compressed.jpg',
    description: "Savory cake ukuran ⌀ 18cm dengan ayam saus telur asin gurih kaya rasa.",
    isDimsum: false
  },
  {
    id: "savory-indomie",
    name: "Indomie Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 55000,
    image: 'images/mie cake.jpg',
    description: "Boleh custom varian Indomie. Kreasi cake unik berbahan Indomie ukuran ⌀ 18cm untuk ulang tahun seru.",
    isDimsum: false
  },
  {
    id: "savory-pempek",
    name: "Pempek Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 170000,
    image: 'https://images.pexels.com/photos/10393670/pexels-photo-10393670.jpeg?cs=srgb&dl=pexels-jamaludin-muh-137935755-10393670.jpg&fm=jpg',
    description: "Pempek lenjer, pempek kulit, pempek adaan, pempek keriting, dan pempek kapal selam + kuah cuko 250ml.",
    isDimsum: false
  },
  {
    id: "savory-sushi",
    name: "Roll Sushi Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm • 19 pcs",
    price: 200000,
    image: 'https://images.pexels.com/photos/10281832/pexels-photo-10281832.jpeg?cs=srgb&dl=pexels-greenwish-_-137929759-10281832.jpg&fm=jpg',
    description: "Susunan roll sushi cake ukuran ⌀ 18cm berisi 19 pcs yang cantik untuk perayaan spesial.",
    isDimsum: false
  },
  {
    id: "savory-honeycomb-pasta",
    name: "Honeycomb Pasta Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 185000,
    image: 'https://images.pexels.com/photos/37181182/pexels-photo-37181182.jpeg?cs=srgb&dl=pexels-max-griss-16866522-37181182.jpg&fm=jpg',
    description: "Pasta panggang bergaya sarang lebah (honeycomb) ukuran ⌀ 18cm dengan cita rasa gurih khas.",
    isDimsum: false
  },
  {
    id: "savory-siomay",
    name: "Siomay Ikan Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 175000,
    image: 'https://images.pexels.com/photos/7287711/pexels-photo-7287711.jpeg?cs=srgb&dl=pexels-anntarazevich-7287711.jpg&fm=jpg',
    description: "Siomay ikan, kubis, pare, kentang, telur, tahu, pangsit goreng/basah dalam sajian cake ⌀ 18cm.",
    isDimsum: false
  },
  {
    id: "savory-salad-sayur",
    name: "Wrapped Salad Sayur Cake",
    collection: "savory",
    category: "savory-main",
    size: "⌀ 18cm",
    price: 185000,
    image: 'https://images.pexels.com/photos/4519053/pexels-photo-4519053.jpeg?cs=srgb&dl=pexels-polina-tankilevitch-4519053.jpg&fm=jpg',
    description: "Kreasi wrapped salad sayur segar bergaya cake ukuran ⌀ 18cm untuk pilihan perayaan yang lebih ringan.",
    isDimsum: false
  }
];

/* ================= HELPER FORMAT & KERANJANG ================= */
function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
}

function countWords(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  } catch (err) {
    // Abaikan jika storage penuh
  }
  updateCartBadges();
}

function addToCart(productId, note = "") {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;
  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId && (item.note || "") === note);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      uid: `${productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId,
      qty: 1,
      note
    });
  }
  saveCart(cart);
}

function updateCartQty(uid, delta) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.uid === uid);
  if (idx === -1) return;
  const nextQty = cart[idx].qty + delta;
  if (nextQty <= 0) {
    cart.splice(idx, 1);
  } else {
    cart[idx].qty = nextQty;
  }
  saveCart(cart);
}

function updateCartNote(uid, note) {
  const cart = getCart();
  const target = cart.find((item) => item.uid === uid);
  if (!target) return;
  target.note = note;
  saveCart(cart);
}

function removeCartItem(uid) {
  const cart = getCart().filter((item) => item.uid !== uid);
  saveCart(cart);
}

function updateCartBadges() {
  const totalQty = getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(totalQty);
  });
}

/* ================= RENDER KARTU PRODUK ================= */
function createProductCardHTML(product) {
  const isSweet = product.collection === "sweet";
  const badgeClass = isSweet ? "badge-sweet" : "badge-savory";
  const badgeLabel = isSweet ? "Sweet Collection" : "Savory Collection";
  const fallbackImg = isSweet ? 'https://images.pexels.com/photos/9405268/pexels-photo-9405268.jpeg?cs=srgb&dl=pexels-jill-wellington-1638660-9405268.jpg&fm=jpg' : 'https://images.pexels.com/photos/17543149/pexels-photo-17543149.jpeg?cs=srgb&dl=pexels-nadin-sh-78971847-17543149.jpg&fm=jpg';

  return `
    <article class="product-card motion-card">
      <div class="product-img-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${fallbackImg}';"
        />
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span class="variant-badge ${badgeClass}">${badgeLabel}</span>
          <span class="product-size">${product.size}</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <strong class="product-price">${formatRupiah(product.price)}</strong>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button
              type="button"
              class="btn btn-primary btn-sm"
              onclick="addToCart('${product.id}'); showAddedToast('${product.name.replace(/'/g, "\\'")}');"
            >
              + Keranjang
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function showAddedToast(productName) {
  let toast = document.getElementById("rh-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "rh-toast";
    toast.style.cssText =
      "position:fixed;bottom:20px;right:20px;z-index:9999;background:#2a191f;color:#fff;padding:12px 16px;border-radius:14px;font-size:0.86rem;box-shadow:0 10px 25px rgba(0,0,0,0.2);transition:opacity 0.25s ease;";
    document.body.appendChild(toast);
  }
  toast.textContent = `Ditambahkan ke keranjang: ${productName}`;
  toast.style.opacity = "1";
  clearTimeout(window.__rhToastTimer);
  window.__rhToastTimer = setTimeout(() => {
    toast.style.opacity = "0";
  }, 2200);
}

function renderProductsGrid(containerId, filterFn = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const list = typeof filterFn === "function" ? PRODUCTS.filter(filterFn) : PRODUCTS;
  container.innerHTML = list.map(createProductCardHTML).join("");
  observeProductCards(container);
}

/* ================= NAVIGASI & ANIMASI ================= */
function initMobileNav() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka menu navigasi");
    toggle.textContent = "☰";
  };

  toggle.addEventListener("click", () => {
    const isOpen = !nav.classList.contains("open");
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    toggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      toggle.blur();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });
}

function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initHomeShowcase() {
  const root = document.getElementById("rh-home-showcase");
  if (!root) return;

  const slides = [
    {
      productId: "sweet-two-tier-tirb",
      eyebrow: "Made for lovely moments",
      title: "A little sweetness goes a long way.",
      description: "Kue pilihan dengan sentuhan personal untuk membuat perayaan terasa lebih hangat.",
      link: "sweet-cakes.html",
      linkLabel: "Jelajahi Sweet Cakes"
    },
    {
      productId: "sweet-gift-set-9",
      eyebrow: "Wrapped with love",
      title: "A little box full of happiness.",
      description: "Gift set mini cake untuk berbagi perhatian, kejutan, dan cerita manis dengan orang terdekat.",
      link: "sweet-cakes.html",
      linkLabel: "Lihat Gift Set"
    },
    {
      productId: "savory-dimsum-love",
      eyebrow: "A savoury surprise",
      title: "Celebrate in your own way.",
      description: "Pilihan savory yang unik untuk perayaan yang ingin tampil sedikit berbeda.",
      link: "savory-cakes.html",
      linkLabel: "Jelajahi Savory Cakes"
    }
  ];

  const title = root.querySelector("[data-showcase-title]");
  const eyebrow = root.querySelector("[data-showcase-eyebrow]");
  const description = root.querySelector("[data-showcase-description]");
  const link = root.querySelector("[data-showcase-link]");
  const image = root.querySelector("[data-showcase-image]");
  const dots = root.querySelector("[data-showcase-dots]");
  const previous = root.querySelector("[data-showcase-prev]");
  const next = root.querySelector("[data-showcase-next]");
  if (!title || !eyebrow || !description || !link || !image || !dots || !previous || !next) return;

  const resolvedSlides = slides.map((slide) => ({ ...slide, product: PRODUCTS.find((item) => item.id === slide.productId) })).filter((slide) => slide.product);
  if (!resolvedSlides.length) return;

  let activeIndex = 0;
  let timer = null;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  dots.innerHTML = resolvedSlides.map((slide, index) =>
    `<button type="button" class="showcase-dot" data-showcase-dot="${index}" aria-label="Tampilkan slide ${index + 1}" aria-current="${index === 0 ? "true" : "false"}"></button>`
  ).join("");

  const dotButtons = Array.from(dots.querySelectorAll("[data-showcase-dot]"));
  const paint = (index) => {
    activeIndex = (index + resolvedSlides.length) % resolvedSlides.length;
    const slide = resolvedSlides[activeIndex];
    title.textContent = slide.title;
    eyebrow.textContent = slide.eyebrow;
    description.textContent = slide.description;
    link.href = slide.link;
    link.textContent = slide.linkLabel;
    image.classList.add("is-changing");
    image.classList.remove("is-unavailable");
    image.closest(".showcase-image-frame")?.classList.remove("image-unavailable");
    image.closest(".showcase-image-frame").dataset.imageLabel = slide.product.name;
    image.alt = slide.product.name;
    image.onload = () => image.classList.remove("is-changing");
    image.onerror = () => {
      image.classList.remove("is-changing");
      image.classList.add("is-unavailable");
      image.closest(".showcase-image-frame")?.classList.add("image-unavailable");
      image.alt = `Foto referensi ${slide.product.name} tidak dapat dimuat`;
    };
    image.src = slide.product.image;
    dotButtons.forEach((dot, dotIndex) => dot.setAttribute("aria-current", String(dotIndex === activeIndex)));
  };

  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (reducedMotion || document.hidden) return;
    timer = window.setInterval(() => paint(activeIndex + 1), 6500);
  };

  previous.addEventListener("click", () => { paint(activeIndex - 1); start(); });
  next.addEventListener("click", () => { paint(activeIndex + 1); start(); });
  dotButtons.forEach((dot) => dot.addEventListener("click", () => { paint(Number(dot.dataset.showcaseDot)); start(); }));
  root.addEventListener("pointerenter", stop);
  root.addEventListener("pointerleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", (event) => { if (!root.contains(event.relatedTarget)) start(); });
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  paint(0);
  start();
}

function initWelcomePopup() {
  const modal = document.getElementById("rh-welcome-modal");
  if (!modal) return;
  const panel = modal.querySelector(".rh-modal-panel");
  const closeControls = modal.querySelectorAll("[data-modal-close]");
  const firstAction = modal.querySelector(".rh-modal-actions a");
  if (!panel) return;

  let alreadyShown = false;
  try { alreadyShown = sessionStorage.getItem("rh_welcome_seen") === "1"; } catch (error) { /* storage may be unavailable for local files */ }
  if (alreadyShown) return;

  let previousFocus = null;
  let opened = false;
  const close = () => {
    if (!opened) return;
    opened = false;
    modal.hidden = true;
    document.body.classList.remove("rh-modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  };
  const open = () => {
    if (opened) return;
    opened = true;
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("rh-modal-open");
    try { sessionStorage.setItem("rh_welcome_seen", "1"); } catch (error) { /* storage may be unavailable for local files */ }
    window.setTimeout(() => (firstAction || panel).focus(), 40);
  };

  closeControls.forEach((control) => control.addEventListener("click", close));
  modal.querySelectorAll(".rh-modal-actions a").forEach((action) => action.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (!opened) return;
    if (event.key === "Escape") { close(); return; }
    if (event.key === "Tab") {
      const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // A delay keeps the welcome message from interrupting the first impression.
  window.setTimeout(open, 10000);
}

let productRevealObserver = null;

function observeProductCards(root = document) {
  root.querySelectorAll(".motion-card:not(.revealed)").forEach((card) => {
    if (productRevealObserver) productRevealObserver.observe(card);
    else card.classList.add("revealed");
  });
}

function initAnimations() {
  if ("IntersectionObserver" in window) {
    productRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  }
  observeProductCards(document);
}

/* ================= WHATSAPP & NOTA PEMBAYARAN ================= */
function getWhatsAppUrl(messageText) {
  const cleanPhone = String(ROMANCE_WA_CONFIG.phone || "").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
}

function openWhatsAppConsultation(customTopic = "") {
  const msg = customTopic
    ? `Hai tim Romance House 🌸 Aku lagi mampir dan pengen ngobrol soal ${customTopic}. Boleh minta sarannya ya?`
    : `Hai tim Romance House 🌸 Aku baru saja mampir ke katalog kue kalian dan pengen konsultasi sebelum pilih kue. Cerita momen spesialku mulai dari sini ya ✨`;
  window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
}

function generateInvoiceNumber() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RH-${y}${m}${d}-${rand}`;
}

function formatDateTimeIndo(dateObj = new Date()) {
  const tanggal = dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const jam = dateObj.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  return { tanggal, jam };
}

function buildOrderPayload({
  cart,
  buyerName,
  buyerPhone,
  buyerAddress,
  eventDate,
  isDropship,
  recipientName,
  recipientAddress,
  paymentMethod
}) {
  const now = new Date();
  const { tanggal, jam } = formatDateTimeIndo(now);
  const invoiceNo = generateInvoiceNumber();

  const items = cart
    .map((entry) => {
      const prod = PRODUCTS.find((p) => p.id === entry.productId);
      if (!prod) return null;
      return {
        id: prod.id,
        name: prod.name,
        size: prod.size,
        collection: prod.collection,
        price: prod.price,
        qty: entry.qty,
        subtotal: prod.price * entry.qty,
        note: (entry.note || "").trim()
      };
    })
    .filter(Boolean);

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);

  return {
    invoiceNo,
    tanggal,
    jam,
    eventDate,
    buyerName,
    buyerPhone,
    buyerAddress,
    isDropship,
    recipientName: isDropship ? recipientName : "",
    recipientAddress: isDropship ? recipientAddress : "",
    paymentMethod,
    items,
    total
  };
}

function buildWarmWhatsAppMessage(order) {
  const itemListText = order.items
    .map((it, idx) => {
      const noteLine = it.note ? `\n     ↳ Catatan/Rasa/Ucapan: "${it.note}"` : "";
      return `${idx + 1}. ${it.name} (${it.size}) ×${it.qty} — ${formatRupiah(it.subtotal)}${noteLine}`;
    })
    .join("\n");

  const deliveryBlock = order.isDropship
    ? `🎁 *Dikirim sebagai Dropshipper*\n• Pengirim / Pemesan: ${order.buyerName} (${order.buyerPhone})\n• Alamat Pemesan: ${order.buyerAddress}\n• Penerima: *${order.recipientName}*\n• Alamat Penerima: ${order.recipientAddress}`
    : `📍 *Detail Pemesan*\n• Nama: ${order.buyerName}\n• No. WA: ${order.buyerPhone}\n• Alamat Lengkap: ${order.buyerAddress}`;

  const paymentClosing =
    order.paymentMethod === "QRIS (ShopeePay)"
      ? `Aku sudah melakukan pembayaran via *QRIS (ShopeePay)* ya! Ini detail nota pesanan *${order.invoiceNo}*—aku juga sudah simpan bukti pembayarannya untuk dicek tim Romance House.`
      : `Aku pilih *Bayar via WhatsApp* untuk pesanan *${order.invoiceNo}* ini. Boleh dibantu arahan pembayaran selanjutnya ya?`;

  return `Halo keluarga *Romance House* ✨🍰
${paymentClosing}

Setiap kue punya cerita, dan aku pengen momen ini terasa spesial buat orang yang dituju 💕

🧾 *No. Nota:* ${order.invoiceNo}
🗓️ *Tanggal & Jam:* ${order.tanggal} • ${order.jam}
🎉 *Tanggal Perayaan/Kirim:* ${order.eventDate}
💳 *Metode Bayar:* ${order.paymentMethod}

${deliveryBlock}

🎂 *Rincian Pesanan:*
${itemListText}

💰 *Total:* *${formatRupiah(order.total)}*

Makasih banyak ya Romance House—ditunggu kabar baiknya! 🌸`;
}

function buildPlainReceiptText(order) {
  const lines = [
    "==========================================",
    "             ROMANCE HOUSE",
    "    Made to Celebrate, Given with Love.",
    "==========================================",
    `No. Nota     : ${order.invoiceNo}`,
    `Tanggal/Jam  : ${order.tanggal}, ${order.jam}`,
    `Tgl Perayaan : ${order.eventDate}`,
    `Pembayaran   : ${order.paymentMethod}`,
    "------------------------------------------",
    "DATA PEMESAN",
    `Nama         : ${order.buyerName}`,
    `No. WA       : ${order.buyerPhone}`,
    `Alamat       : ${order.buyerAddress}`
  ];

  if (order.isDropship) {
    lines.push(
      "------------------------------------------",
      "DROPSHIPPER / PENERIMA",
      `Penerima     : ${order.recipientName}`,
      `Alamat Kirim : ${order.recipientAddress}`
    );
  }

  lines.push("------------------------------------------", "RINCIAN PESANAN");
  order.items.forEach((it, i) => {
    lines.push(`${i + 1}. ${it.name} (${it.size})`);
    lines.push(`   ${it.qty} x ${formatRupiah(it.price)} = ${formatRupiah(it.subtotal)}`);
    if (it.note) {
      lines.push(`   Catatan: ${it.note}`);
    }
  });

  lines.push(
    "------------------------------------------",
    `TOTAL BAYAR  : ${formatRupiah(order.total)}`,
    "==========================================",
    "Terima kasih telah merayakan momen spesial",
    "bersama Romance House."
  );

  return lines.join("\n");
}

function downloadReceiptTxt(order) {
  if (!order) return;
  const blob = new Blob([buildPlainReceiptText(order)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Nota-${order.invoiceNo}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

try {
  localStorage.setItem(STORAGE_ORDERS_KEY, localStorage.getItem(STORAGE_ORDERS_KEY) || "[]");
} catch (err) {
  // Abaikan
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadges();
  initMobileNav();
  initHeaderScroll();
  initHomeShowcase();
  initWelcomePopup();
  initAnimations();
});