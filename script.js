const defaultUsers = [
  { name: "Admin", email: "admin@example.com", role: "admin", password: "123456" },
  { name: "User", email: "user@example.com", role: "user", password: "123456" }
];

if (!localStorage.getItem("users")) localStorage.setItem("users", JSON.stringify(defaultUsers));
if (!localStorage.getItem("products")) {
  const sampleProducts = [
    { id: Date.now(), name: "Tai nghe Bluetooth", price: 350000, desc: "Tai nghe không dây chất lượng cao", img: "https://cdn.tgdd.vn/Products/Images/54/264111/Slider/tai-nghe-bluetooth-jbl-tune-510bt-den-600x600.jpg" },
    { id: Date.now()+1, name: "Bàn phím cơ", price: 800000, desc: "Phím nhạy, bền", img: "https://cdn.tgdd.vn/Products/Images/54/264111/Slider/ban-phim-co-logitech-g413-carbon-600x600.jpg" }
  ];
  localStorage.setItem("products", JSON.stringify(sampleProducts));
}

//Trang Đăng nhập
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const users = JSON.parse(localStorage.getItem("users"));
      const user = users.find(u => u.email === email && u.password === password);
      const errorEl = document.getElementById("error");

      if (!user) {
        errorEl.textContent = "Sai email hoặc mật khẩu!";
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));
      if (user.role === "admin") location.href = "admin.html";
      else location.href = "home.html";
    });
  }

  //Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      location.href = "login.html";
    });
  }

  //Trang Home
  if (location.pathname.endsWith("home.html")) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser || currentUser.role !== "user") location.href = "login.html";

    const products = JSON.parse(localStorage.getItem("products"));
    const list = document.getElementById("productList");
    list.innerHTML = products.map(p => `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>💰 ${p.price.toLocaleString()}đ</p>
        <p>${p.desc}</p>
      </div>
    `).join("");
  }

  //Trang Admin
  if (location.pathname.endsWith("admin.html")) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser || currentUser.role !== "admin") location.href = "login.html";

    renderUsers();
    renderProducts();

    // Quản lý người dùng
    const userForm = document.getElementById("userForm");
    userForm.addEventListener("submit", e => {
      e.preventDefault();
      let users = JSON.parse(localStorage.getItem("users"));
      const id = document.getElementById("userId").value;
      const name = document.getElementById("userName").value;
      const email = document.getElementById("userEmail").value;
      const role = document.getElementById("userRole").value;

      if (id) {
        const i = users.findIndex(u => u.email === id);
        users[i] = { ...users[i], name, email, role };
      } else {
        users.push({ name, email, role, password: "123456" });
      }
      localStorage.setItem("users", JSON.stringify(users));
      userForm.reset();
      renderUsers();
    });
  }
});

//Hàm render
function renderUsers() {
  const tbody = document.querySelector("#userTable tbody");
  const users = JSON.parse(localStorage.getItem("users"));
  tbody.innerHTML = users.map(u => `
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role}</td>
      <td>
        <button onclick="editUser('${u.email}')">Sửa</button>
        <button onclick="deleteUser('${u.email}')">Xóa</button>
      </td>
    </tr>
  `).join("");
}

function editUser(email) {
  const users = JSON.parse(localStorage.getItem("users"));
  const user = users.find(u => u.email === email);
  document.getElementById("userId").value = user.email;
  document.getElementById("userName").value = user.name;
  document.getElementById("userEmail").value = user.email;
  document.getElementById("userRole").value = user.role;
}

function deleteUser(email) {
  let users = JSON.parse(localStorage.getItem("users"));
  users = users.filter(u => u.email !== email);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}

//Sản phẩm
function renderProducts() {
  const tbody = document.querySelector("#productTable tbody");
  if (!tbody) return;
  const products = JSON.parse(localStorage.getItem("products"));
  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.name}</td>
      <td>${p.price.toLocaleString()}đ</td>
      <td>${p.desc}</td>
      <td><img src="${p.img}" width="60"></td>
      <td>
        <button onclick="editProduct(${p.id})">Sửa</button>
        <button onclick="deleteProduct(${p.id})">Xóa</button>
      </td>
    </tr>
  `).join("");

  const form = document.getElementById("productForm");
  form.onsubmit = (e) => {
    e.preventDefault();
    let products = JSON.parse(localStorage.getItem("products"));
    const id = document.getElementById("productId").value;
    const name = document.getElementById("productName").value;
    const price = parseFloat(document.getElementById("productPrice").value);
    const desc = document.getElementById("productDesc").value;
    const img = document.getElementById("productImg").value || "https://via.placeholder.com/200";

    if (id) {
      const i = products.findIndex(p => p.id == id);
      products[i] = { ...products[i], name, price, desc, img };
    } else {
      products.push({ id: Date.now(), name, price, desc, img });
    }
    localStorage.setItem("products", JSON.stringify(products));
    form.reset();
    renderProducts();
  };
}

function editProduct(id) {
  const products = JSON.parse(localStorage.getItem("products"));
  const p = products.find(x => x.id == id);
  document.getElementById("productId").value = p.id;
  document.getElementById("productName").value = p.name;
  document.getElementById("productPrice").value = p.price;
  document.getElementById("productDesc").value = p.desc;
  document.getElementById("productImg").value = p.img;
}

function deleteProduct(id) {
  let products = JSON.parse(localStorage.getItem("products"));
  products = products.filter(p => p.id != id);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}
