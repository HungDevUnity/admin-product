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

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("main section");
  const userBtn = document.getElementById("user");
  const productBtn = document.getElementById("product");
  const logoutBtn = document.getElementById("logoutBtn");

  let currentView = localStorage.getItem("adminView") || "user";

  function showSection(type) {
    if (type === "user") {
      sections[0].style.display = "block";
      sections[1].style.display = "none";
      userBtn.classList.add("active");
      productBtn.classList.remove("active");
    } else {
      sections[0].style.display = "none";
      sections[1].style.display = "block";
      productBtn.classList.add("active");
      userBtn.classList.remove("active");
    }
    localStorage.setItem("adminView", type);
  }

  showSection(currentView);

  userBtn.addEventListener("click", () => showSection("user"));
  productBtn.addEventListener("click", () => showSection("product"));

  logoutBtn.addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn đăng xuất không?")) {
      localStorage.removeItem("adminView");
      window.location.href = "login.html";
    }
  });
});
