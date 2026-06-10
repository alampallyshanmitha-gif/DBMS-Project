const API = "http://localhost:5000";

let allPurchases = [];

// =========================
// GET ALL PURCHASE ORDERS
// =========================
async function getPurchases(){

    try{

        const res = await fetch(`${API}/purchaseOrders`);
        const data = await res.json();

        allPurchases = data;

        displayPurchases(data);

    }
    catch(err){
        console.log("Error fetching purchases:", err);
    }
}

// =========================
// DISPLAY PURCHASE TABLE
// =========================
function displayPurchases(purchases){

    let rows = "";

    purchases.forEach(p => {

        rows += `
        <tr>
            <td>${p.purchase_id}</td>
            <td>${p.supplier_id}</td>
            <td>${p.medicine_id}</td>
            <td>${p.quantity_ordered}</td>
            <td>${p.order_date}</td>
            <td>₹${p.total_cost}</td>
        </tr>
        `;
    });

    document.getElementById("purchaseTable").innerHTML = rows;
}

// =========================
// ADD PURCHASE ORDER
// =========================
document.getElementById("purchaseForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const purchase = {
        supplier_id: document.getElementById("supplier_id").value,
        medicine_id: document.getElementById("medicine_id").value,
        quantity_ordered: document.getElementById("quantity_ordered").value,
        order_date: document.getElementById("order_date").value,
        total_cost: document.getElementById("total_cost").value
    };

    try{

        const res = await fetch(`${API}/addPurchaseOrder`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(purchase)
        });

        const msg = await res.text();
        alert(msg);

        this.reset();
        getPurchases();
        getRecentPurchases();

    }
    catch(err){
        console.log("Add purchase error:", err);
    }
});

// =========================
// RECENT PURCHASES (TOP 5)
// =========================
async function getRecentPurchases(){

    try{

        const res = await fetch(`${API}/recentPurchases`);
        const data = await res.json();

        let rows = "";

        data.forEach(p => {

            rows += `
            <tr>
                <td>${p.purchase_id}</td>
                <td>${p.supplier_id}</td>
                <td>${p.medicine_id}</td>
                <td>${p.quantity_ordered}</td>
                <td>${p.order_date}</td>
                <td>₹${p.total_cost}</td>
            </tr>
            `;
        });

        document.getElementById("recentPurchaseTable").innerHTML = rows;

    }
    catch(err){
        console.log("Recent purchases error:", err);
    }
}

// =========================
// INIT
// =========================
getPurchases();
getRecentPurchases();