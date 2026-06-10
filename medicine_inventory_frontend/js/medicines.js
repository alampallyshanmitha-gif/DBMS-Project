const API = "http://localhost:5000";

let allMedicines = [];

// =========================
// LOAD MEDICINES
// =========================
async function getMedicines(){

    try{
        const res = await fetch(`${API}/medicines`);
        const data = await res.json();

        allMedicines = data;

        displayMedicines(allMedicines);
    }
    catch(err){
        console.log("Error loading medicines:", err);
    }
}

// =========================
// DISPLAY TABLE
// =========================
function displayMedicines(list){

    let rows = "";

    list.forEach(m => {

        rows += `
        <tr>
            <td>${m.medicine_id}</td>
            <td>${m.medicine_name}</td>
            <td>${m.company}</td>
            <td>${m.category}</td>
            <td>${m.stock_quantity}</td>
            <td>₹${m.price}</td>
            <td>${m.expiry_date}</td>
        </tr>
        `;
    });

    document.getElementById("medicineTable").innerHTML = rows;
}

// =========================
// 🔥 FIXED SEARCH + CATEGORY FILTER
// =========================
function applyFilters(){

    const search = document.getElementById("searchInput").value.toLowerCase().trim();
    const category = document.getElementById("categorySearch").value.toLowerCase().trim();

    const filtered = allMedicines.filter(m => {

        const matchSearch =
            (m.medicine_name || "").toLowerCase().includes(search) ||
            (m.company || "").toLowerCase().includes(search) ||
            (m.category || "").toLowerCase().includes(search);

        const matchCategory =
            category === "" ||
            (m.category || "").toLowerCase().includes(category);

        return matchSearch && matchCategory;
    });

    displayMedicines(filtered);
}
// =========================
// LOW STOCK
// =========================
function lowStock() {

    const filtered = allMedicines.filter(
        m => Number(m.stock_quantity) <= 50
    );

    displayMedicines(filtered);
}

// =========================
// HIGH STOCK
// =========================
function highStock() {

    const filtered = allMedicines.filter(
        m => Number(m.stock_quantity) > 50
    );

    displayMedicines(filtered);
}

// =========================
// OUT OF STOCK
// =========================
function outOfStock() {

    const filtered = allMedicines.filter(
        m => Number(m.stock_quantity) === 0
    );

    displayMedicines(filtered);
}

// =========================
// SORT BY PRICE
// =========================
function sortByPrice() {

    const sorted = [...allMedicines].sort(
        (a, b) => Number(a.price) - Number(b.price)
    );

    displayMedicines(sorted);
}
// =========================
// EXPIRING SOON (NEXT 180 DAYS)
// =========================
function expiringSoon() {

    const today = new Date();

    const filtered = allMedicines.filter(m => {

        if (!m.expiry_date) return false;

        const expiry = new Date(m.expiry_date);

        const daysLeft = Math.floor(
            (expiry.getTime() - today.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        return daysLeft >= 0 && daysLeft <= 180;
    });

    displayMedicines(filtered);
}

// =========================
// RESET ALL FILTERS
// =========================
function resetFilters() {

    document.getElementById("searchInput").value = "";
    document.getElementById("categorySearch").value = "";

    displayMedicines(allMedicines);
}

// =========================
// LIVE SEARCH EVENTS
// =========================
document.getElementById("searchInput")
.addEventListener("keyup", applyFilters);

document.getElementById("categorySearch")
.addEventListener("keyup", applyFilters);

// =========================
// ADD MEDICINE
// =========================
document.getElementById("medicineForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const medicine = {
        medicine_name: document.getElementById("medicine_name").value,
        company: document.getElementById("company").value,
        category: document.getElementById("category").value,
        stock_quantity: document.getElementById("stock_quantity").value,
        price: document.getElementById("price").value,
        expiry_date: document.getElementById("expiry_date").value,
        supplier_id: document.getElementById("supplier_id").value
    };

    try{
        await fetch(`${API}/addMedicine`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(medicine)
        });

        alert("Medicine Added Successfully");
        this.reset();

        getMedicines();
    }
    catch(err){
        console.log(err);
    }
});

// =========================
// INIT
// =========================
getMedicines();