const API = "http://localhost:5000";

/* LOAD TOTAL SALES */

async function loadTotalSales(){

    const response =
    await fetch(`${API}/totalSales`);

    const data =
    await response.json();

    document.getElementById(
    "totalSales").innerText =
    "₹" + (data[0].total_sales || 0);

}

/* DAILY SALES */

async function loadDailySales(){

    const response =
    await fetch(`${API}/dailySales`);

    const data =
    await response.json();

    if(data.length > 0){

        document.getElementById(
        "dailySales").innerText =
        "₹" + data[0].total_sales;

    }

}

/* MONTHLY SALES */

async function loadMonthlySales(){

    const response =
    await fetch(`${API}/monthlySales`);

    const data =
    await response.json();

    if(data.length > 0){

        document.getElementById(
        "monthlySales").innerText =
        "₹" + data[0].total_sales;

    }

    const labels =
    data.map(item => `Month ${item.month}`);

    const values =
    data.map(item => item.total_sales);

    new Chart(

        document.getElementById("monthlyChart"),

        {

            type:"bar",

            data:{

                labels:labels,

                datasets:[{

                    label:"Monthly Sales",

                    data:values,

                    backgroundColor:"#2563eb"

                }]

            }

        }

    );

}

/* YEARLY SALES */

async function loadYearlySales(){

    const response =
    await fetch(`${API}/yearlySales`);

    const data =
    await response.json();

    if(data.length > 0){

        document.getElementById(
        "yearlySales").innerText =
        "₹" + data[0].total_sales;

    }

    const labels =
    data.map(item => item.year);

    const values =
    data.map(item => item.total_sales);

    new Chart(

        document.getElementById("yearlyChart"),

        {

            type:"line",

            data:{

                labels:labels,

                datasets:[{

                    label:"Yearly Sales",

                    data:values,

                    borderColor:"#ef4444",

                    backgroundColor:"rgba(239,68,68,0.2)",

                    fill:true

                }]

            }

        }

    );

}

/* RECENT SALES */

async function loadRecentSales(){

    const response =
    await fetch(`${API}/recentSales`);

    const data =
    await response.json();

    const table =
    document.getElementById(
    "recentSalesTable");

    table.innerHTML = "";

    data.forEach((sale)=>{

        table.innerHTML += `

        <tr>

            <td>${sale.customer_name}</td>

            <td>₹${sale.total_amount}</td>

            <td>${sale.sale_date}</td>

        </tr>

        `;

    });

}

/* ALL SALES */

async function loadAllSales(){

    const response =
    await fetch(`${API}/sales`);

    const data =
    await response.json();

    const table =
    document.getElementById(
    "salesTable");

    table.innerHTML = "";

    data.forEach((sale)=>{

        table.innerHTML += `

        <tr>

            <td>${sale.sale_id}</td>

            <td>${sale.medicine_id}</td>

            <td>${sale.quantity_sold}</td>

            <td>₹${sale.total_amount}</td>

            <td>${sale.sale_date}</td>

        </tr>

        `;

    });

}

/* ADD SALE */

document.getElementById(
"saleForm")

.addEventListener("submit",

async(e)=>{

    e.preventDefault();

    const sale = {

        medicine_id:
        document.getElementById(
        "medicine_id").value,

        quantity_sold:
        document.getElementById(
        "quantity_sold").value,

        total_amount:
        document.getElementById(
        "total_amount").value,

        sale_date:
        document.getElementById(
        "sale_date").value,

        customer_name:
        document.getElementById(
        "customer_name").value

    };

    const response =
    await fetch(`${API}/addSale`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(sale)

    });

    const msg =
    await response.text();

    alert(msg);

    loadAllSales();

    loadRecentSales();

});

/* PAGE LOAD */

loadTotalSales();
loadDailySales();
loadMonthlySales();
loadYearlySales();
loadRecentSales();
loadAllSales();