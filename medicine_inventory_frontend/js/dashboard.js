const API = 'http://localhost:5000';

// ===============================
// ADMIN / LOGIN / LOGOUT HANDLING
// ===============================

// Go to login page when Admin is clicked
function goToLogin(){
    window.location.href = "index.html";
}

// Logout function
function logout(){
    alert("Logged out successfully!");
    window.location.href = "index.html";
}

// Optional: auto-redirect if not logged in (simple protection)
function checkLogin(){
    const isLoggedIn = localStorage.getItem("loggedIn");

    if(!isLoggedIn){
        window.location.href = "index.html";
    }
}

// Call this on dashboard load if needed
// checkLogin();
// ===============================
// TOTAL MEDICINES
// ===============================

async function loadTotalMedicines(){

    try{

        const res = await fetch(`${API}/totalMedicines`);

        const data = await res.json();

        document.getElementById('totalMedicines').innerHTML =
        data[0]?.total_medicines || 0;

    }

    catch(err){

        console.log('Medicine Error', err);

    }

}


// ===============================
// TOTAL SALES
// ===============================

async function loadTotalSales(){

    try{

        const res = await fetch(`${API}/totalSales`);

        const data = await res.json();

        document.getElementById('totalSales').innerHTML =
        '₹' + (data[0]?.total_sales || 0);

    }

    catch(err){

        console.log('Sales Error', err);

    }

}


// ===============================
// TOTAL CUSTOMERS
// ===============================

async function loadTotalCustomers(){

    try{

        const res = await fetch(`${API}/totalCustomers`);

        const data = await res.json();

        document.getElementById('totalCustomers').innerHTML =
        data[0]?.total_customers || 0;

    }

    catch(err){

        console.log('Customer Error', err);

    }

}


// ===============================
// LOW STOCK COUNT
// ===============================

async function loadLowStockCount(){

    try{

        const res = await fetch(`${API}/lowStockAlert`);

        const data = await res.json();

        document.getElementById('lowStock').innerHTML =
        data.length;

    }

    catch(err){

        console.log('Low Stock Error', err);

    }

}


// ===============================
// RECENT SALES TABLE
// ===============================

async function loadRecentSales(){

    try{

        const res = await fetch(`${API}/recentSales`);

        const data = await res.json();

        let rows = '';

        data.forEach((sale)=>{

            rows += `

            <tr>

                <td>${sale.sale_id}</td>

                <td>${sale.customer_name}</td>

                <td>₹${sale.total_amount}</td>

                <td>${sale.sale_date}</td>

            </tr>

            `;

        });

        document.getElementById('salesTable').innerHTML = rows;

    }

    catch(err){

        console.log('Recent Sales Error', err);

    }

}


// ===============================
// LOW STOCK TABLE
// ===============================

async function loadLowStockTable(){

    try{

        const res = await fetch(`${API}/lowStockAlert`);

        const data = await res.json();

        let rows = '';

        data.forEach((medicine)=>{

            rows += `

            <tr>

                <td>${medicine.medicine_name}</td>

                <td>${medicine.stock_quantity}</td>

                <td>₹${medicine.price}</td>

            </tr>

            `;

        });

        document.getElementById('lowStockTable').innerHTML = rows;

    }

    catch(err){

        console.log('Low Stock Table Error', err);

    }

}


// ===============================
// MONTHLY SALES CHART
// ===============================

async function loadMonthlyChart(){

    try{

        const res = await fetch(`${API}/monthlySales`);

        const data = await res.json();

        const labels = data.map(item => `Month ${item.month}`);

        const totals = data.map(item => item.total_sales);

        const ctx =
        document.getElementById('monthlyChart');

        new Chart(ctx, {

            type:'line',

            data:{

                labels:labels,

                datasets:[{

                    label:'Monthly Sales',

                    data:totals,

                    borderColor:'#3b82f6',

                    backgroundColor:'rgba(59,130,246,0.2)',

                    fill:true,

                    tension:0.4

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false

            }

        });

    }

    catch(err){

        console.log('Monthly Chart Error', err);

    }

}


// ===============================
// TOP SELLING CHART
// ===============================

async function loadTopSellingChart(){

    try{

        const res = await fetch(`${API}/topSellingMedicines`);

        const data = await res.json();

        const labels = data.map(item =>
            `Medicine ${item.medicine_id}`
        );

        const totals = data.map(item =>
            item.total_sold
        );

        const ctx =
        document.getElementById('topSellingChart');

        new Chart(ctx, {

            type:'bar',

            data:{

                labels:labels,

                datasets:[{

                    label:'Top Selling Medicines',

                    data:totals,

                    backgroundColor:[

                        '#3b82f6',
                        '#22c55e',
                        '#f59e0b',
                        '#ef4444',
                        '#8b5cf6'

                    ],

                    borderRadius:10

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false

            }

        });

    }

    catch(err){

        console.log('Top Selling Error', err);

    }

}

// ===============================
// DAILY SALES CHART
// ===============================

async function loadDailyChart(){

    try{

        const res = await fetch(`${API}/dailySales`);

        const data = await res.json();

        const labels = data.map(item =>
            item.sale_date
        );

        const totals = data.map(item =>
            item.total_sales
        );

        const ctx =
        document.getElementById('dailyChart');

        new Chart(ctx, {

            type:'bar',

            data:{

                labels:labels,

                datasets:[{

                    label:'Daily Sales',

                    data:totals,

                    backgroundColor:'#22c55e',

                    borderRadius:10

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false

            }

        });

    }

    catch(err){

        console.log('Daily Chart Error', err);

    }

}
// ===============================
// YEARLY SALES CHART
// ===============================

async function loadYearlyChart(){

    try{

        const res = await fetch(`${API}/yearlySales`);

        const data = await res.json();

        const labels = data.map(item =>
            item.year
        );

        const totals = data.map(item =>
            item.total_sales
        );

        const ctx =
        document.getElementById('yearlyChart');

        new Chart(ctx, {

            type:'line',

            data:{

                labels:labels,

                datasets:[{

                    label:'Yearly Sales',

                    data:totals,

                    borderColor:'#ef4444',

                    backgroundColor:'rgba(239,68,68,0.2)',

                    fill:true,

                    tension:0.4

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false

            }

        });

    }

    catch(err){

        console.log('Yearly Chart Error', err);

    }

}
// ===============================
// LOAD EVERYTHING
// ===============================

loadTotalMedicines();

loadTotalSales();

loadTotalCustomers();

loadLowStockCount();

loadRecentSales();

loadLowStockTable();

loadMonthlyChart();

loadTopSellingChart();
loadDailyChart();
loadYearlyChart();