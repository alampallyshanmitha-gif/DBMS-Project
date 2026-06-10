const API = "http://localhost:5000";

let allSuppliers = [];

// =========================
// LOAD ALL SUPPLIERS
// =========================
async function getSuppliers(){

    try{

        const res = await fetch(`${API}/suppliers`);
        const data = await res.json();

        allSuppliers = data;

        displaySuppliers(data);
        loadTotalSuppliers();

    }
    catch(err){
        console.log("Error loading suppliers:", err);
    }
}

// =========================
// DISPLAY SUPPLIERS TABLE
// =========================
function displaySuppliers(suppliers){

    let rows = "";

    suppliers.forEach(s => {

        rows += `
        <tr>
            <td>${s.supplier_id}</td>
            <td>${s.supplier_name}</td>
            <td>${s.phone}</td>
            <td>${s.email}</td>
            <td>${s.address}</td>
        </tr>
        `;
    });

    document.getElementById("supplierTable").innerHTML = rows;
}

// =========================
// ADD SUPPLIER
// =========================
document.getElementById("supplierForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const supplier = {
        supplier_name: document.getElementById("supplier_name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value
    };

    try{

        const res = await fetch(`${API}/addSupplier`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(supplier)
        });

        const msg = await res.text();
        alert(msg);

        this.reset();
        getSuppliers();

    }
    catch(err){
        console.log("Add supplier error:", err);
    }
});

// =========================
// TOTAL SUPPLIERS
// =========================
async function loadTotalSuppliers(){

    try{

        const res = await fetch(`${API}/totalSuppliers`);
        const data = await res.json();

        document.getElementById("totalSuppliers").innerText =
        data[0]?.total_suppliers || 0;

    }
    catch(err){
        console.log("Total suppliers error:", err);
    }
}

// =========================
// INIT
// =========================
getSuppliers();