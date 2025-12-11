// scripts/app.js

document.addEventListener("DOMContentLoaded", function () {
  // --- التنقل بين الصفحات ---
  const navItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetPage = item.dataset.page;

      // إزالة active من كل nav-item و page
      navItems.forEach(nav => nav.classList.remove("active"));
      pages.forEach(p => p.classList.remove("active"));

      // إضافة active للعنصر المستهدف
      item.classList.add("active");
      document.getElementById(`page-${targetPage}`).classList.add("active");
    });
  });

  // --- وضع ليلي ونهاري ---
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const body = document.body;
    const currentTheme = body.getAttribute("data-theme");
    if (currentTheme === "dark") {
      body.setAttribute("data-theme", "light");
    } else {
      body.setAttribute("data-theme", "dark");
    }
  });

  // --- مثال: تهيئة الرسوم البيانية ---
  const ctxProfits = document.getElementById("chart-profits");
  if (ctxProfits) {
    new Chart(ctxProfits, {
      type: "line",
      data: {
        labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"],
        datasets: [{
          label: "الأرباح",
          data: [1200, 1500, 1000, 2000, 1800, 2200],
          backgroundColor: "rgba(139,92,246,0.2)",
          borderColor: "rgba(139,92,246,1)",
          borderWidth: 2,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // --- مثال رسوم Stores ---
  const ctxStores = document.getElementById("chart-stores");
  if (ctxStores) {
    new Chart(ctxStores, {
      type: "bar",
      data: {
        labels: ["متجر 1", "متجر 2", "متجر 3", "متجر 4"],
        datasets: [{
          label: "الأداء",
          data: [50, 70, 40, 90],
          backgroundColor: ["#8b5cf6","#7c3aed","#a78bfa","#c4b5fd"]
        }]
      },
      options: { responsive: true, plugins:{legend:{display:false}} }
    });
  }

  // --- مثال رسوم العمليات ---
  const ctxOperations = document.getElementById("chart-operations");
  if (ctxOperations) {
    new Chart(ctxOperations, {
      type: "pie",
      data: {
        labels: ["متجر 1", "متجر 2", "متجر 3"],
        datasets: [{
          data: [15, 30, 55],
          backgroundColor: ["#8b5cf6","#7c3aed","#c084fc"]
        }]
      },
      options: { responsive: true }
    });
  }
});
