// ===========================
// Bharani Saree Account Manager
// Part 1
// ===========================

let customers = JSON.parse(localStorage.getItem("customers")) || [];
let totalCollection = Number(localStorage.getItem("totalCollection")) || 0;
let monthHistory = JSON.parse(localStorage.getItem("monthHistory")) || [];
let editIndex = -1;

// App Load
window.onload = function () {

    customers.forEach(c => {

        if (!c.status) {
            c.status = "pending";
        }

    });

    saveData();

    document.getElementById("total").innerHTML =
        "₹" + totalCollection;

    displayCustomers(customers);

};

// Save Data
function saveData() {

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

    localStorage.setItem(
        "totalCollection",
        totalCollection
    );

    localStorage.setItem(
        "monthHistory",
        JSON.stringify(monthHistory)
    );

}

// Display Customers
function displayCustomers(list = customers) {

    let customerList = document.getElementById("customerList");
    customerList.innerHTML = "";

    list.forEach((c) => {

    let index = customers.indexOf(c);

        customerList.innerHTML += `
        <div class="customer">

        <b>📅 Date :</b> ${c.date}<br><br>

        <b>👤 Customer :</b> ${c.name}<br><br>
       <b>Status :</b>

${c.status==="visited"
?
"🟢 Visited This Month"
:
"🔴 Pending Visit"}

<br><br>
        <b>📞 Phone :</b> ${c.phone}<br><br>

        <b>💰 Balance :</b> ₹${c.balance}<br>

        <b>🛍 Purchase :</b> ₹${c.purchase}<br>

        <b>💵 Hand :</b> ₹${c.paymentHand}<br>

        <b>📱 GPay :</b> ₹${c.paymentGpay}<br>

        <b>💳 Total Paid :</b> ₹${c.payment}<br>

        <b>🧾 New Balance :</b> ₹${c.newBalance}<br><br>

        <div class="actionButtons">

        <button class="editBtn"
        onclick="editCustomer(${index})">
        ✏ Edit
        </button>

        <button class="deleteBtn"
        onclick="deleteCustomer(${index})">
        🗑 Delete
        </button>

       <button class="shareBtn"
       onclick="shareCustomer(${index})">
       📤 WhatsApp Share
       </button>

        </div>

        </div>
        `;
    });

    document.getElementById("total").innerHTML = "₹" + totalCollection;
}

// Search Customer
function searchCustomer() {

    let keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    let result = customers.filter(c =>
        c.name.toLowerCase().includes(keyword)
    );

    displayCustomers(result);
}
// ===========================
// Part 2
// Add Customer & Edit Customer
// ===========================

function addCustomer() {

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let balance = Number(document.getElementById("balance").value);
    let purchase = Number(document.getElementById("purchase").value);
    let paymentHand = Number(document.getElementById("paymentHand").value);
    let paymentGpay = Number(document.getElementById("paymentGpay").value);

    if (
        name == "" ||
        phone == "" ||
        isNaN(balance) ||
        isNaN(purchase) ||
        isNaN(paymentHand) ||
        isNaN(paymentGpay)
    ) {
        alert("Please fill all fields.");
        return;
    }

    let payment = paymentHand + paymentGpay;
    let newBalance = (balance + purchase) - payment;

    let now = new Date();

    let date =
now.getFullYear() + "-" +
String(now.getMonth() + 1).padStart(2, "0") + "-" +
String(now.getDate()).padStart(2, "0") + " " +
String(now.getHours()).padStart(2, "0") + ":" +
String(now.getMinutes()).padStart(2, "0") + ":" +
String(now.getSeconds()).padStart(2, "0");

   let customer = {

    name,
    phone,
    balance,
    purchase,
    paymentHand,
    paymentGpay,
    payment,
    newBalance,

    date,

    lastVisit: date,

    status: "visited"

};

    // EDIT MODE
    if (editIndex >= 0) {

        totalCollection -= customers[editIndex].payment;

        customers[editIndex] = customer;

        customers[editIndex].status = "visited";

        totalCollection += payment;

        editIndex = -1;

        document.querySelector("button").innerHTML = "➕ Add Customer";

    } else {

        customers.push(customer);

        totalCollection += payment;

    }

    saveData();

    displayCustomers();

    clearForm();

}

// Edit Customer
function editCustomer(index) {

    let c = customers[index];

    document.getElementById("name").value = c.name;
    document.getElementById("phone").value = c.phone;
    document.getElementById("balance").value = c.balance;
    document.getElementById("purchase").value = c.purchase;
    document.getElementById("paymentHand").value = c.paymentHand;
    document.getElementById("paymentGpay").value = c.paymentGpay;

    editIndex = index;

    document.querySelector("button").innerHTML = "💾 Update Customer";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
// ===========================
// Part 3
// Delete Customer, Clear Form
// ===========================

// Delete Customer
function deleteCustomer(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    totalCollection -= customers[index].payment;

    customers.splice(index, 1);

    saveData();

    displayCustomers();

}

// Clear Input Fields
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("balance").value = "";
    document.getElementById("purchase").value = "";
    document.getElementById("paymentHand").value = "";
    document.getElementById("paymentGpay").value = "";

    editIndex = -1;

    document.querySelector("button").innerHTML = "➕ Add Customer";

}

// Reset All Data
function resetAllData() {

    let ok = confirm(
        "Delete ALL customer records?\nThis cannot be undone."
    );

    if (!ok) return;

    customers = [];
    totalCollection = 0;

    saveData();

    displayCustomers();

    clearForm();

    alert("All customer records deleted.");

}

// Auto Refresh Total
document.getElementById("total").innerHTML = "₹" + totalCollection;

// ===========================
// Bharani Saree Account Manager
// Version 2.0 Completed
// ===========================
function shareCustomer(index){

    let c = customers[index];

    let message =
`🧾 Bharani Saree Account Manager

👤 Customer : ${c.name}
📞 Phone : ${c.phone}

💰 Balance : ₹${c.balance}
🛍 Purchase : ₹${c.purchase}

💵 Hand Payment : ₹${c.paymentHand}
📱 GPay Payment : ₹${c.paymentGpay}

💳 Total Paid : ₹${c.payment}

🧾 New Balance : ₹${c.newBalance}

📅 ${c.date}`;

    if (navigator.share) {
    navigator.share({
        title: "Bharani Saree Account Manager",
        text: message
    });
} else {
    navigator.clipboard.writeText(message);
    alert("Customer details copied. Paste it in WhatsApp.");
}

}
function backupData(){

    let data = {
        customers,
        totalCollection
    };

    let blob = new Blob(
        [JSON.stringify(data,null,2)],
        {type:"application/json"}
    );

    let link=document.createElement("a");

    link.href=URL.createObjectURL(blob);

    link.download="Bharani_Saree_Backup.json";

    link.click();

}
function restoreData(event){

    let file=event.target.files[0];

    if(!file) return;

    let reader=new FileReader();

    reader.onload=function(e){

        let data=JSON.parse(e.target.result);

        customers=data.customers || [];

        totalCollection=data.totalCollection || 0;

        saveData();

        displayCustomers();

        alert("Backup Restored Successfully");

    };

    reader.readAsText(file);

}
function showMonthlyReport(){

    let visited = customers.filter(c => c.status === "visited");

    let totalCustomers = visited.length;

    let totalPurchase = visited.reduce((sum, c) => sum + c.purchase, 0);

    let totalHand = visited.reduce((sum, c) => sum + c.paymentHand, 0);

    let totalGPay = visited.reduce((sum, c) => sum + c.paymentGpay, 0);

    let totalCollection = visited.reduce((sum, c) => sum + c.payment, 0);

    // Visited + Pending
    let totalPending = customers.reduce((sum, c) => sum + c.newBalance, 0);

    alert(

`📊 MONTHLY REPORT

👥 Total Customers : ${totalCustomers}

🛍 Total Purchase : ₹${totalPurchase}

💵 Hand Collection : ₹${totalHand}

📱 GPay Collection : ₹${totalGPay}

💰 Total Collection : ₹${totalCollection}

📒 Total Pending : ₹${totalPending}`

    );

}
function filterByDateRange() {

    let from = document.getElementById("fromDate").value;
    let to = document.getElementById("toDate").value;

    if (from === "" || to === "") {
        alert("Please select both dates.");
        return;
    }

    let filtered = customers.filter(c => {
        let customerDate = c.date.substring(0, 10); // YYYY-MM-DD
        return customerDate >= from && customerDate <= to;
    });

    displayCustomers(filtered);
}
function showAllCustomers(){

    displayCustomers(customers);

    document.getElementById("search").value="";

}
let now = new Date();

let date =
now.getFullYear() + "-" +
String(now.getMonth() + 1).padStart(2, "0") + "-" +
String(now.getDate()).padStart(2, "0") + " " +
String(now.getHours()).padStart(2, "0") + ":" +
String(now.getMinutes()).padStart(2, "0") + ":" +
String(now.getSeconds()).padStart(2, "0");
function showVisitedCustomers(){

    let visited = customers.filter(c => c.status === "visited");

    if(visited.length === 0){
        alert("No visited customers this month.");
        return;
    }

    displayCustomers(visited);

}
function showPendingCustomers(){

    let pending = customers.filter(c => c.status === "pending");

    if(pending.length === 0){
        alert("No pending customers.");
        return;
    }

    displayCustomers(pending);

}
function resetMonthlyCycle(){

    let ok = confirm(
`⚠️ Start New Month?

This will:

✅ Save current month history
✅ Move all customers to Pending
✅ Clear Monthly Recap

Continue?`
    );

    if(!ok) return;

    let visited = customers.filter(c => c.status === "visited");

let pending = customers.filter(c => c.status === "pending");

// Summary Calculation
let totalPurchase = visited.reduce((sum, c) => sum + c.purchase, 0);

let totalHand = visited.reduce((sum, c) => sum + c.paymentHand, 0);

let totalGPay = visited.reduce((sum, c) => sum + c.paymentGpay, 0);

let monthlyCollection = visited.reduce((sum, c) => sum + c.payment, 0);

// Pending = ALL customers
let totalPending = customers.reduce((sum, c) => sum + c.newBalance, 0);

let now = new Date();

monthHistory.push({

    month: now.toLocaleString("default",{
        month:"long",
        year:"numeric"
    }),

    visitedCustomers: JSON.parse(JSON.stringify(visited)),

    pendingCustomers: JSON.parse(JSON.stringify(pending)),

    totalCustomers: customers.length,

    totalPurchase: totalPurchase,

    totalHand: totalHand,

    totalGPay: totalGPay,

    totalCollection: monthlyCollection,

    totalPending: totalPending

});

    customers.forEach(c=>{

    c.status = "pending";

    c.balance = 0;      // Old Balance reset

    c.purchase = 0;
    c.paymentHand = 0;
    c.paymentGpay = 0;
    c.payment = 0;

    // newBalance reset aagadhu
});

totalCollection = 0;
// Total Payment Collection This Month reset

saveData();

displayCustomers();

alert("✅ New Month Started");

}

function showMonthHistory(){

    if(monthHistory.length===0){

        alert("No Month History");

        return;

    }

    let html="";

    monthHistory.forEach((m,index)=>{

        html+=`

        <div class="historyCard">

        <h3>${m.month}</h3>

        👥 Total Customers :
${m.totalCustomers}<br>

✅ Visited :
${m.visitedCustomers.length}<br>

📌 Pending :
${m.pendingCustomers.length}<br>

🛍️ Total Purchase :
₹${m.totalPurchase}<br>

💵 Hand Collection :
₹${m.totalHand}<br>

📱 GPay Collection :
₹${m.totalGPay}<br>

💰 Total Collection :
₹${m.totalCollection}<br>

📒 Total Pending :
₹${m.totalPending}<br><br>

        <button
        onclick="viewHistory(${index})">

       <button onclick="viewHistory(${index})">
       👁 View Details

       </button>

       <button onclick="shareMonthHistory(${index})">
       📤 WhatsApp
       </button>

        </div>

        `;

    });

    document.getElementById("historyList").innerHTML=html;

    document.getElementById("historyScreen").style.display="flex";

}
function closeHistory(){

    document.getElementById("historyScreen").style.display="none";

}
function viewHistory(index){

    let m=monthHistory[index];

    let text=`📅 ${m.month}\n\n`;

    text+="✅ Visited Customers\n\n";

    m.visitedCustomers.forEach(c=>{

        text+=
`${c.name}
📞 ${c.phone}
💰 Balance : ₹${c.newBalance}

`;

    });

    text+="\n📌 Pending Customers\n\n";

    m.pendingCustomers.forEach(c=>{

        text+=
`${c.name}
📞 ${c.phone}
💰 Balance : ₹${c.newBalance}

`;

    });

    alert(text);

}
function viewHistory(index){

    let m = monthHistory[index];

    let html = `

    <div class="historyCard">

    <h2>📅 ${m.month}</h2>

    <h3>✅ Visited Customers</h3>

    `;

    m.visitedCustomers.forEach(c=>{

        html += `

        <p>

        👤 ${c.name}<br>

        📞 ${c.phone}<br>

        💰 Balance : ₹${c.newBalance}

        </p>

        <hr>

        `;

    });

    html += `

    <h3>📌 Pending Customers</h3>

    `;

    m.pendingCustomers.forEach(c=>{

        html += `

        <p>

        👤 ${c.name}<br>

        📞 ${c.phone}<br>

        💰 Balance : ₹${c.newBalance}

        </p>

        <hr>

        `;

    });

    html += `

    <br>

    <button onclick="deleteHistory(${index})">

    🗑 Delete This History

    </button>

    <br><br>

    <button onclick="showMonthHistory()">

    🔙 Back

    </button>

    </div>

    `;

    document.getElementById("historyList").innerHTML = html;

}
function shareMonthHistory(index){

    let m = monthHistory[index];

    let msg =
`📊 ${m.month} REPORT

👥 Total Customers : ${m.totalCustomers}

✅ Visited : ${m.visitedCustomers.length}

📌 Pending : ${m.pendingCustomers.length}

🛍 Total Purchase : ₹${m.totalPurchase}

💵 Hand Collection : ₹${m.totalHand}

📱 GPay Collection : ₹${m.totalGPay}

💰 Total Collection : ₹${m.totalCollection}

📒 Total Pending : ₹${m.totalPending}

━━━━━━━━━━━━━━━━━━
✅ VISITED CUSTOMERS
━━━━━━━━━━━━━━━━━━
`;

    m.visitedCustomers.forEach((c,i)=>{

        msg +=
`${i+1}. ${c.name}
📞 ${c.phone}
💰 Balance : ₹${c.newBalance}
🛍 Purchase : ₹${c.purchase}
💵 Hand : ₹${c.paymentHand}
📱 GPay : ₹${c.paymentGpay}
💳 Paid : ₹${c.payment}
📅 Last Visit : ${c.lastVisit}

`;

    });

    msg +=
`━━━━━━━━━━━━━━━━━━
📌 PENDING CUSTOMERS
━━━━━━━━━━━━━━━━━━
`;

    m.pendingCustomers.forEach((c,i)=>{

        msg +=
`${i+1}. ${c.name}
📞 ${c.phone}
💰 Balance : ₹${c.newBalance}
🛍 Purchase : ₹${c.purchase}
💵 Hand : ₹${c.paymentHand}
📱 GPay : ₹${c.paymentGpay}
💳 Paid : ₹${c.payment}
📅 Last Visit : ${c.lastVisit}

`;

    });

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(msg),
        "_blank"
    );

}
function deleteHistory(index){

    let ok = confirm(

`Delete this month history?

This cannot be undone.`

    );

    if(!ok) return;

    monthHistory.splice(index,1);

    saveData();

    showMonthHistory();

}