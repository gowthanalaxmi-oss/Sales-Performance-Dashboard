// ===============================
// BAR CHART
// ===============================
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Laptop", "Mobile", "Chair"],
        datasets: [{
            label: "Product Sales",   // ✅ Must add label to remove "undefined"
            data: [80000, 60000, 30000],
            backgroundColor: ["#4e79a7", "#f28e2b", "#e15759"]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// ===============================
// LINE CHART
// ===============================
new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar"],
        datasets: [{
            label: "Monthly Revenue", // ✅ Must add label
            data: [50000, 70000, 60000],
            borderColor: "#4e79a7",
            backgroundColor: "rgba(78, 121, 167, 0.2)",
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// ===============================
// PIE CHART
// ===============================
new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Electronics", "Furniture", "Accessories"],
        datasets: [{
            label: "Category Sales",   // ✅ Must add label
            data: [140000, 50000, 15000],
            backgroundColor: ["#4e79a7", "#e15759", "#f28e2b"]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false   // ✅ NO scales for pie chart
    }
});
