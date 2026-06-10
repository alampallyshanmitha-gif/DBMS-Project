const API = "http://localhost:5000";

let allCustomers = [];

// =========================
// INIT
// =========================
async function init() {
    await loadCustomers();
    await loadTopCustomers();
    await loadFrequentCustomers();
    await loadVIPCustomers();
}

init();


// =========================
// LOAD ALL CUSTOMERS
// =========================
async function loadCustomers() {
    try {
        const res = await fetch(`${API}/customers`);
        const data = await res.json();

        allCustomers = data;

        displayCustomers(data);

        document.getElementById("totalCustomers").innerText = data.length;

    } catch (err) {
        console.log(err);
    }
}


// =========================
// DISPLAY CUSTOMERS
// =========================
function displayCustomers(customers) {

    let rows = "";

    customers.forEach(c => {
        rows += `
        <tr onclick="loadHistory('${c.customer_name}')">
            <td>${c.customer_id}</td>
            <td>${c.customer_name}</td>
            <td>${c.phone}</td>
            <td>${c.email}</td>
            <td>${c.city}</td>
        </tr>
        `;
    });

    document.getElementById("customerTable").innerHTML = rows;
}


// =========================
// ADD CUSTOMER (IMPORTANT FIX)
// =========================
document.getElementById("customerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const customer_name = document.getElementById("customer_name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const city = document.getElementById("city").value.trim();

    try {
        const res = await fetch(`${API}/addCustomer`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customer_name,
                phone,
                email,
                city
            })
        });

        const msg = await res.text();

        alert(msg);

        // refresh table
        loadCustomers();

        // clear form
        document.getElementById("customerForm").reset();

    } catch (err) {
        console.log(err);
        alert("Error adding customer");
    }
});


// =========================
// SEARCH FILTER
// =========================
document.getElementById("searchInput").addEventListener("keyup", applyFilters);
document.getElementById("citySearchInput").addEventListener("keyup", applyFilters);

function applyFilters() {

    const name = document.getElementById("searchInput").value.toLowerCase();
    const city = document.getElementById("citySearchInput").value.toLowerCase();

    const filtered = allCustomers.filter(c =>
        c.customer_name.toLowerCase().includes(name) &&
        c.city.toLowerCase().includes(city)
    );

    displayCustomers(filtered);
}


// =========================
// TOP CUSTOMERS
// =========================
async function loadTopCustomers() {
    try {
        const res = await fetch(`${API}/topCustomers`);
        const data = await res.json();
        document.getElementById("topCustomers").innerText = data.length;
    } catch (err) {
        console.log(err);
    }
}


// =========================
// FREQUENT CUSTOMERS
// =========================
async function loadFrequentCustomers() {
    try {
        const res = await fetch(`${API}/frequentCustomers`);
        const data = await res.json();
        document.getElementById("frequentCustomers").innerText = data.length;
    } catch (err) {
        console.log(err);
    }
}


// =========================
// VIP CUSTOMERS
// =========================
async function loadVIPCustomers() {
    try {
        const res = await fetch(`${API}/vipCustomers`);
        const data = await res.json();
        document.getElementById("vipCustomers").innerText = data.length;
    } catch (err) {
        console.log(err);
    }
}


// =========================
// PURCHASE HISTORY
// =========================
async function loadHistory(customerName) {

    try {
        const res = await fetch(`${API}/customerHistory/${customerName}`);
        const data = await res.json();

        let rows = "";

        data.forEach(s => {
            rows += `
            <tr>
                <td>${s.sale_id}</td>
                <td>${s.customer_name}</td>
                <td>₹${s.total_amount}</td>
                <td>${s.sale_date}</td>
            </tr>
            `;
        });

        document.getElementById("historyTable").innerHTML = rows;

    } catch (err) {
        console.log(err);
    }
}