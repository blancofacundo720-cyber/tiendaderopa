// Precios 2026 editables y número de WhatsApp (código país + área + número)
const WHATSAPP_NUMBER = "5492646226246";

const PRODUCTS = [
  {
    id: "bermuda-baggy",
    name: "Bermuda Baggy",
    category: "Bottoms",
    price: 54000,
    img: "img/bermuda.png",
    isCap: false,
    allowColorSwap: true,
    description: "Corte ancho de inspiración urbana con lavado gris desgastado.",
    sizes: ["38", "40", "42", "44", "46"],
    colors: [{ name: "Gris lavado", hex: "#a7aeba", filter: "none" }]
  },
  {
    id: "camisa-lino",
    name: "Camisa de Lino",
    category: "Camisas",
    price: 68000,
    img: "img/Camisa de lino blanca.png",
    isCap: false,
    allowColorSwap: true,
    description: "Camisa manga corta de lino liviano, cuello abierto y caída fresca.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blanco", hex: "#f8fafc", filter: "none" },
      { name: "Arena", hex: "#d6c3a5", filter: "sepia(0.32) saturate(1.1) brightness(0.96)" },
      { name: "Negro", hex: "#111111", filter: "grayscale(1) invert(0.92) contrast(1.15)" }
    ]
  },
  {
    id: "remera-oversize",
    name: "Remera Oversize",
    category: "Remeras",
    price: 42000,
    img: "img/remera.png",
    isCap: false,
    allowColorSwap: true,
    description: "Calce boxy con hombros caídos y estampa frontal BAWE.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crema", hex: "#f5ebe0", filter: "none" },
      { name: "Negro", hex: "#111111", filter: "grayscale(1) invert(0.92) contrast(1.15)" },
      {name: "Marrón", hex: "#693826", filter: "sepia(0.8) saturate(1.2) brightness(0.72)"
}
      
    ]
  },
  {
    id: "remera-The North Face",
    name: "Remera The North Face ",
    category: "Remeras",
    price: 38000,
    img: "img/Camiseta negra The North Face aislada.png",
    isCap: false,
    allowColorSwap: true,
    description: "Algodón pesado negro con detalle minimalista al pecho.",
    sizes: ["S", "M", "L", "XL"],
colors: [
    { name: "Negro", hex: "#111827", filter: "none" },
    { name: "Blanco", hex: "#FFFFFF", filter: "grayscale(1) invert(1) contrast(1.15)" },
]
},

  {
    id: "pantalon-lino-blanco",
    name: "Pantalón de Lino Blanco",
    category: "Bottoms",
    price: 74000,
    img: "img/Pantalón blanco de lino con cordón.png",
    isCap: false,
    allowColorSwap: true,
    description: "Pantalón amplio con cintura elastizada y cordón ajustable.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
    { name: "Blanco", hex: "#f8fafc", filter: "none" },
      { name: "Piedra", hex: "#a8a29e", filter: "brightness(0.88) contrast(1.05)" },
      { name: "Arena", hex: "#d6c3a5", filter: "sepia(0.26) saturate(1.1)" },
      { name: "Negro", hex: "#111111", filter: "grayscale(1) invert(0.92) contrast(1.15)" },
    ]
  },
  {
    id: "remera-mujer",
    name: "Remera Mujer",
    category: "Remeras",
    price: 36000,
    img: "img/Camiseta Adidas azul.png",
    isCap: false,
    allowColorSwap: true,
    description: "Silueta entallada de algodón suave con emblema central.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Azul", hex: "#1d4ed8", filter: "none" },
      { name: "Violeta", hex: "#6d28d9", filter: "hue-rotate(48deg) saturate(1.05)" },
      { name: "Verde", hex: "#0f766e", filter: "hue-rotate(-65deg) saturate(0.95)" },
      { name: "Borgoña", hex: "#9f1239", filter: "hue-rotate(135deg) saturate(1.15)" }
    ]
  },

{
  id: "pantalon-lino-crema-corto",
   name: "Pantalón de Lino corto Crema",
    category: "Bottoms",
    price: 15000,
    img: "img/Pantalones cortos de lino beige.png",
    isCap: false,
    allowColorSwap: true,
    description: "Pantalón comodo y fresco.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crema", hex: "#e7e5e4", filter: "none" },
     { name: "Negro", hex: "#111111", filter: "grayscale(1) invert(0.92) contrast(1.15)" },
      { name: "Arena", hex: "#d6c3a5", filter: "sepia(0.26) saturate(1.1)" },
    ]
    
  },

  {
    id: "gorra-trucker-vintage",
    name: "Gorra Trucker Vintage",
    category: "Gorras",
    price: 34000,
    img: "img/Gorra trucker The North Face artesanal.png",
    isCap: true,
    allowColorSwap: false,
    description: "Efecto gastado con bordado frontal estilo NYC.",
    sizes: ["Única"],
    colors: [{ name: "Carbón lavado", hex: "#374151", filter: "none" }]
  },
  {
    id: "gorra-new-era",
    name: "Gorra New Era",
    category: "Gorras",
    price: 69000,
    img: "img/Gorra negra New Era con logo NY.png",
    isCap: true,
    allowColorSwap: false,
    description: "Estructura clásica con visera plana y logo blanco contrastante.",
    sizes: ["7 1/8", "7 1/4", "7 3/8", "Única"],
    colors: [{ name: "Negro / Blanco", hex: "#111827", filter: "none" }]
  }
];

const formatARS = (n) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

const mod = (n, m) => ((n % m) + m) % m;

function shortestDelta(from, to, m) {
  let d = to - from;
  if (d > m / 2) d -= m;
  if (d < -m / 2) d += m;
  return d;
}

// Estado del perchero
const track = document.getElementById("rackTrack");
const stage = document.getElementById("rackStage");
const count = PRODUCTS.length;

let scrollPos = 0;
let velocity = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartPos = 0;
let movedDistance = 0;
let activeIndex = -1;

const items = PRODUCTS.map((p, i) => {
  const el = document.createElement("div");
  el.className = `rack-item${p.isCap ? " is-cap" : ""}`;
  el.innerHTML = `
    ${p.isCap ? "" : '<div class="hanger-hook"></div>'}
    <span class="price-tag">${formatARS(p.price)}</span>
    <img src="${p.img}" alt="${p.name}" loading="lazy" />
  `;
  el.addEventListener("click", () => {
    if (movedDistance > 8) return;
    const nearest = Math.round(scrollPos);
    const currentIdx = mod(nearest, count);
    if (i === currentIdx) {
      openModal(i);
    } else {
      scrollPos = nearest + shortestDelta(currentIdx, i, count);
    }
  });
  track.appendChild(el);
  return el;
});

function updateActiveInfo(index) {
  if (index === activeIndex) return;
  activeIndex = index;
  const p = PRODUCTS[index];
  document.getElementById("activeCategory").textContent = p.category;
  document.getElementById("activeName").textContent = p.name;
  document.getElementById("activeDesc").textContent = p.description;
  document.getElementById("activePrice").textContent = formatARS(p.price);
}

function renderRack() {
  const stageW = stage.clientWidth;
  const spread = Math.min(205, stageW * 0.21);

  items.forEach((el, i) => {
    const offset = shortestDelta(mod(scrollPos, count), i, count);
    const absOff = Math.abs(offset);

    const x = offset * spread;
    const arcY = Math.pow(offset, 2) * 16;
    const tilt = Math.max(-22, Math.min(22, offset * 9.5));
    const scale = Math.max(0.62, 1.06 - absOff * 0.14);
    const opacity = absOff > 3.2 ? 0 : Math.max(0.25, 1 - absOff * 0.24);
    const zIndex = Math.round(30 - absOff * 8);

    el.style.transform = `translate(-50%, ${arcY}px) translateX(${x}px) rotate(${tilt}deg) scale(${scale})`;
    el.style.opacity = String(opacity);
    el.style.zIndex = String(zIndex);
    el.style.filter = absOff < 0.45 ? "none" : "blur(0.4px)";
  });

  updateActiveInfo(mod(Math.round(scrollPos), count));
}

function tick() {
  if (!isDragging) {
    scrollPos += velocity;
    velocity *= 0.92;
    if (Math.abs(velocity) < 0.002) {
      const target = Math.round(scrollPos);
      scrollPos += (target - scrollPos) * 0.12;
      velocity = 0;
    }
  }
  renderRack();
  requestAnimationFrame(tick);
}

// Drag mouse y táctil
stage.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".rail-arrow")) return;
  isDragging = true;
  dragStartX = e.clientX;
  dragStartPos = scrollPos;
  movedDistance = 0;
  velocity = 0;
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - dragStartX;
  movedDistance = Math.abs(dx);
  const prevPos = scrollPos;
  scrollPos = dragStartPos - dx / 145;
  velocity = scrollPos - prevPos;
});

window.addEventListener("pointerup", () => {
  isDragging = false;
});

document.getElementById("prevBtn").addEventListener("click", () => {
  scrollPos = Math.round(scrollPos) - 1;
});

document.getElementById("nextBtn").addEventListener("click", () => {
  scrollPos = Math.round(scrollPos) + 1;
});

document.getElementById("jumpCapsBtn").addEventListener("click", () => {
  const capIdx = PRODUCTS.findIndex((p) => p.isCap);
  if (capIdx >= 0) {
    const nearest = Math.round(scrollPos);
    scrollPos = nearest + shortestDelta(mod(nearest, count), capIdx, count);
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  }
});

// Modal Detalle
let modalProduct = null;
let selectedColor = null;
let selectedSize = null;
let modalQty = 1;

const backdrop = document.getElementById("detailBackdrop");
const modalImg = document.getElementById("modalImg");
const modalQtyValue = document.getElementById("modalQtyValue");

function syncModalQty() {
  modalQtyValue.textContent = String(modalQty);
}

function openModal(index) {
  modalProduct = PRODUCTS[index];
  selectedColor = modalProduct.colors[0];
  selectedSize = modalProduct.sizes[0];
  modalQty = 1;
  syncModalQty();

  document.getElementById("modalCategory").textContent = modalProduct.category;
  document.getElementById("modalTitle").textContent = modalProduct.name;
  document.getElementById("modalPrice").textContent = formatARS(modalProduct.price);
  document.getElementById("modalDesc").textContent = modalProduct.description;

  modalImg.src = modalProduct.img;
  modalImg.alt = modalProduct.name;

  document.getElementById("colorNote").textContent = modalProduct.allowColorSwap
    ? "Cambio de color habilitado en esta prenda."
    : "Color original preservado para no alterar textura o bordado.";

  renderSwatches();
  renderSizes();
  applyPreviewColor();
  backdrop.classList.remove("hidden");
}

function applyPreviewColor() {
  if (!modalProduct || !selectedColor) return;

  // Si el color tiene una imagen propia, usamos esa imagen.
  // Si no, mantenemos la imagen original y aplicamos el filtro configurado.
  modalImg.src = selectedColor.img || modalProduct.img;
  modalImg.alt = `${modalProduct.name} - ${selectedColor.name}`;
  modalImg.style.filter = selectedColor.img
    ? "none"
    : (modalProduct.allowColorSwap ? (selectedColor.filter || "none") : "none");

  document.getElementById("selectedColorLabel").textContent = selectedColor.name;
}

function renderSwatches() {
  const wrap = document.getElementById("colorSwatches");
  wrap.innerHTML = "";
  modalProduct.colors.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `swatch${c.name === selectedColor.name ? " active" : ""}`;
    btn.style.background = c.hex;
    btn.title = c.name;
    btn.addEventListener("click", () => {
      selectedColor = c;
      applyPreviewColor();
      renderSwatches();
    });
    wrap.appendChild(btn);
  });
}

function renderSizes() {
  const wrap = document.getElementById("sizeOptions");
  wrap.innerHTML = "";
  modalProduct.sizes.forEach((s) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `size-pill${s === selectedSize ? " active" : ""}`;
    btn.textContent = s;
    btn.addEventListener("click", () => {
      selectedSize = s;
      renderSizes();
    });
    wrap.appendChild(btn);
  });
}

document.getElementById("modalQtyMinus").addEventListener("click", () => {
  modalQty = Math.max(1, modalQty - 1);
  syncModalQty();
});

document.getElementById("modalQtyPlus").addEventListener("click", () => {
  modalQty = Math.min(99, modalQty + 1);
  syncModalQty();
});

document.getElementById("openDetailBtn").addEventListener("click", () => {
  openModal(activeIndex >= 0 ? activeIndex : 0);
});
document.getElementById("closeModalBtn").addEventListener("click", () => backdrop.classList.add("hidden"));
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) backdrop.classList.add("hidden");
});

// Carrito
let cart = [];
const feedbackEl = document.getElementById("cartFeedback");

function renderCart() {
  const container = document.getElementById("cartItems");
  const badge = document.getElementById("cartBadge");
  const subtotalEl = document.getElementById("cartSubtotal");

  badge.textContent = String(cart.reduce((acc, item) => acc + item.qty, 0));

  if (cart.length === 0) {
    container.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tu carrito está vacío.</p>';
    subtotalEl.textContent = formatARS(0);
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.8rem;color:#64748b;">Talle ${item.size} · ${item.color}</div>
          <div style="font-weight:700;margin-top:4px;">${formatARS(item.price * item.qty)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control qty-control--compact" aria-label="Cantidad de ${item.name}">
            <button type="button" class="qty-btn" data-dec="${idx}" aria-label="Restar unidad">−</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-inc="${idx}" aria-label="Sumar unidad">+</button>
          </div>
          <button type="button" class="cart-remove-btn" data-remove="${idx}">Quitar</button>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-dec"));
      if (!cart[idx]) return;
      if (cart[idx].qty > 1) {
        cart[idx].qty -= 1;
      } else {
        cart.splice(idx, 1);
      }
      renderCart();
    });
  });

  container.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-inc"));
      if (!cart[idx]) return;
      cart[idx].qty = Math.min(99, cart[idx].qty + 1);
      renderCart();
    });
  });

  container.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-remove"));
      cart.splice(idx, 1);
      renderCart();
    });
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  subtotalEl.textContent = formatARS(subtotal);
}

document.getElementById("addToCartBtn").addEventListener("click", () => {
  if (!modalProduct) return;
  const qtyToAdd = Math.max(1, modalQty);
  const existing = cart.find(
    (i) => i.id === modalProduct.id && i.color === selectedColor.name && i.size === selectedSize
  );
  if (existing) {
    existing.qty = Math.min(99, existing.qty + qtyToAdd);
  } else {
    cart.push({
      id: modalProduct.id,
      name: modalProduct.name,
      price: modalProduct.price,
      color: selectedColor.name,
      size: selectedSize,
      qty: qtyToAdd
    });
  }
  feedbackEl.textContent = "";
  renderCart();
  backdrop.classList.add("hidden");
  openCart();
});

const drawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");

function openCart() {
  drawer.classList.add("open");
  cartBackdrop.classList.remove("hidden");
}

function closeCart() {
  drawer.classList.remove("open");
  cartBackdrop.classList.add("hidden");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("whatsappBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    feedbackEl.textContent = "Agregá al menos una prenda antes de enviar por WhatsApp.";
    return;
  }
  feedbackEl.textContent = "";
  const lines = cart.map(
    (i) => `• ${i.qty}x ${i.name} (${i.size}, ${i.color}) — ${formatARS(i.price * i.qty)}`
  );
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const msg = encodeURIComponent(
    `Hola! Quiero hacer este pedido:\n${lines.join("\n")}\nEnvío: A coordinar\nTotal: ${formatARS(total)}`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

renderCart();
tick();