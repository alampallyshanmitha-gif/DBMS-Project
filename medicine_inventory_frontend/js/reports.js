const API = "http://localhost:5000";

// =========================
// DAILY SALES
// =========================
async function loadDailySales(){

    const res = await fetch(`${API}/dailySales`);
    const data = await res.json();

    // total sum
    let total = 0;
    data.forEach(d => total += Number(d.total_sales));
    document.getElementById("dailyTotal").innerText = total;

    // chart
    const labels = data.map(d => d.sale_date);
    const values = data.map(d => d.total_sales);

    new Chart(document.getElementById("dailyChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Daily Sales",
                data: values,
                backgroundColor: "#22c55e"
            }]
        }
    });
}

// =========================
// MONTHLY SALES
// =========================
async function loadMonthlySales(){

    const res = await fetch(`${API}/monthlySales`);
    const data = await res.json();

    let total = 0;
    data.forEach(d => total += Number(d.total_sales));
    document.getElementById("monthlyTotal").innerText = total;

    const labels = data.map(d => `M${d.month}-${d.year}`);
    const values = data.map(d => d.total_sales);

    new Chart(document.getElementById("monthlyChart"), {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: "Monthly Sales",
                data: values,
                borderColor: "#3b82f6",
                fill: true
            }]
        }
    });
}

// =========================
// YEARLY SALES
// =========================
async function loadYearlySales(){

    const res = await fetch(`${API}/yearlySales`);
    const data = await res.json();

    let total = 0;
    data.forEach(d => total += Number(d.total_sales));
    document.getElementById("yearlyTotal").innerText = total;

    const labels = data.map(d => d.year);
    const values = data.map(d => d.total_sales);

    new Chart(document.getElementById("yearlyChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Yearly Sales",
                data: values,
                backgroundColor: "#ef4444"
            }]
        }
    });
}

// =========================
// INIT
// =========================
loadDailySales();
loadMonthlySales();
loadYearlySales();