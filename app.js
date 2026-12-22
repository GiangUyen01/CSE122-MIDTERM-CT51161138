const PRODUCTS = {
  "item-01": { id: "item-01", name: "Laptop Pro 14", price: 16990000, image: "assets/images/item-01.jpg" },
  "item-02": { id: "item-02", name: "Smartphone Pro", price: 21990000, image: "assets/images/item-02.jpg" },
  "item-03": { id: "item-03", name: "Tai nghe Wireless", price: 2990000, image: "assets/images/item-03.jpg" }
};
let cart = [];
formatMoney(n) {
  return n.toLocaleString("vi-VN") + " đ";
}

addToCart(id) {
  const p = PRODUCTS[id];
  if (!p) return;
  const row = cart.find((x) => x.id === id);
  if (row) row.qty += 1;
  else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 });
  renderCart();
}

changeQty(id, delta) {
  const row = cart.find((x) => x.id === id);
  if (!row) return;
  const next = row.qty + delta;
  if (next < 1) return;
  row.qty = next;
  renderCart();
}

removeItem(id) {
  cart = cart.filter((x) => x.id !== id);
  renderCart();
}

 renderCart() {
  const tbody = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-count");

  const qtySum = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  countEl.textContent = qtySum;
  totalEl.textContent = formatMoney(total);

  if (!cart.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Giỏ hàng đang trống.</td></tr>';
    return;
  }

  tbody.innerHTML = cart.map((x) => `
    <tr>
      <td>
        <div class="d-flex align-items-center">
          <img src="${x.image}" alt="${x.name}" class="cart-thumb">
          <span>${x.name}</span>
        </div>
      </td>
      <td class="text-end text-nowrap">${formatMoney(x.price)}</td>
      <td class="text-center text-nowrap">
        <button type="button" class="btn btn-sm btn-outline-secondary btn-minus" data-id="${x.id}">-</button>
        <span class="mx-2 fw-semibold">${x.qty}</span>
        <button type="button" class="btn btn-sm btn-outline-secondary btn-plus" data-id="${x.id}">+</button>
      </td>
      <td class="text-end fw-semibold text-primary-brand text-nowrap">${formatMoney(x.price * x.qty)}</td>
      <td class="text-end">
        <button type="button" class="btn btn-sm btn-outline-danger btn-del" data-id="${x.id}">Xóa</button>
      </td>
    </tr>
  `).join("");
}

document.querySelectorAll("#product-list button[data-id]").forEach((btn) => {
  btn.addEventListener("click", () => addToCart(btn.dataset.id));
});

document.getElementById("cart-items").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.classList.contains("btn-minus")) changeQty(id, -1);
  if (btn.classList.contains("btn-plus")) changeQty(id, 1);
  if (btn.classList.contains("btn-del")) removeItem(id);
});

document.getElementById("clear-cart-btn").addEventListener("click", () => {
  cart = [];
  renderCart();
});

  nameEl.classList.toggle("is-invalid", !name);
  emailEl.classList.toggle("is-invalid", !okEmail);
  phoneEl.classList.toggle("is-invalid", !okPhone);

  if (!name || !okEmail || !okPhone) {
    box.className = "alert alert-danger mt-3 mb-0";
    box.textContent = "Vui lòng nhập đủ họ tên, email hợp lệ và số điện thoại 10 chữ soos.";
    return;
  }

  if (!cart.length) {
    box.className = "alert alert-warning mt-3 mb-0";
    box.textContent = "Giỏ hàng đang trống, hãy thêm sản phẩm trước khi đặt hàng.";
    return;
  }

  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  box.className = "alert alert-success mt-3 mb-0";
  box.innerHTML = `Đặt hàng thành công! Cảm ơn <strong>${name}</strong> — Tổng tiền: <strong>${formatMoney(total)}</strong>.`;
});

renderCart();