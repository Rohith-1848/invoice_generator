
// Add Product
function addProduct() {

    let products = document.getElementById("products");

    let div = document.createElement("div");

    div.className = "product";

    div.innerHTML = `
        <input type="text" class="name" placeholder="Product Name">

        <input type="number" class="quantity"
        placeholder="Quantity" min="1">

        <input type="number" class="price"
        placeholder="Price" min="0" step="0.01">

        <button type="button" class="delete"
        onclick="removeProduct(this)">Remove</button>
    `;

    products.appendChild(div);
}


// Remove Product
function removeProduct(button) {

    button.parentElement.remove();

    calculateTotal();
}


// Calculate Total
function calculateTotal() {

    let quantities = document.querySelectorAll(".quantity");

    let prices = document.querySelectorAll(".price");

    let subtotal = 0;

    for (let i = 0; i < quantities.length; i++) {

        let quantity = Number(quantities[i].value);

        let price = Number(prices[i].value);

        if (quantities[i].value !== "" &&
            prices[i].value !== "" &&
            Number.isInteger(quantity) &&
            quantity > 0 &&
            Number.isFinite(price) &&
            price >= 0) {

            subtotal = subtotal + (quantity * price);
        }
    }

    let gst = Number(document.getElementById("gst").value);

    if (!Number.isFinite(gst) || gst < 0 || gst > 100) {
        gst = 0;
    }

    let gstAmount = subtotal * gst / 100;

    let grandTotal = subtotal + gstAmount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gstAmount").innerText =
        gstAmount.toFixed(2);

    document.getElementById("grandTotal").innerText =
        grandTotal.toFixed(2);

    return {
        subtotal: subtotal,
        gstAmount: gstAmount,
        grandTotal: grandTotal
    };
}


// Validate User Details
function validateInvoice() {

    let company = document.getElementById("companyName").value.trim();

    let customer = document.getElementById("customerName").value.trim();

    let invoiceNumber = document.getElementById("invoiceNumber").value.trim();

    let products = document.querySelectorAll(".product");

    if (company === "") {
        alert("Enter company name");
        return false;
    }

    if (customer === "") {
        alert("Enter customer name");
        return false;
    }

    if (invoiceNumber === "") {
        alert("Enter invoice number");
        return false;
    }

    if (products.length === 0) {
        alert("Add at least one product");
        return false;
    }

    for (let product of products) {

        let name = product.querySelector(".name").value.trim();

        let quantityInput = product.querySelector(".quantity");

        let priceInput = product.querySelector(".price");

        let quantity = Number(quantityInput.value);

        let price = Number(priceInput.value);

        if (name === "" ||
            quantityInput.value === "" ||
            priceInput.value === "" ||
            !Number.isInteger(quantity) ||
            quantity <= 0 ||
            !Number.isFinite(price) ||
            price < 0) {

            alert("Please enter valid product details");
            return false;
        }
    }

    let gst = Number(document.getElementById("gst").value);

    if (!Number.isFinite(gst) || gst < 0 || gst > 100) {
        alert("GST must be between 0 and 100");
        return false;
    }

    if (document.getElementById("paymentMethod").value === "") {
        alert("Select payment method");
        return false;
    }

    return true;
}


// Generate Invoice
function generateInvoice() {

    if (!validateInvoice()) {
        return;
    }

    let totals = calculateTotal();

    let company = document.getElementById("companyName").value;

    let companyAddress = document.getElementById("companyAddress").value;

    let companyPhone = document.getElementById("companyPhone").value;

    let companyEmail = document.getElementById("companyEmail").value;

    let customer = document.getElementById("customerName").value;

    let customerAddress = document.getElementById("customerAddress").value;

    let customerPhone = document.getElementById("customerPhone").value;

    let customerEmail = document.getElementById("customerEmail").value;

    let invoiceNumber = document.getElementById("invoiceNumber").value;

    let invoiceDate = document.getElementById("invoiceDate").value;

    let dueDate = document.getElementById("dueDate").value;

    let paymentMethod = document.getElementById("paymentMethod").value;

    let paymentStatus = document.getElementById("paymentStatus").value;

    let gst = document.getElementById("gst").value;

    let productRows = document.querySelectorAll(".product");

    let productTable = "";

    for (let product of productRows) {

        let name = product.querySelector(".name").value;

        let quantity = Number(product.querySelector(".quantity").value);

        let price = Number(product.querySelector(".price").value);

        let total = quantity * price;

        productTable += `
            <tr>
                <td>${escapeHTML(name)}</td>
                <td>${quantity}</td>
                <td>₹${price.toFixed(2)}</td>
                <td>₹${total.toFixed(2)}</td>
            </tr>
        `;
    }

    let output = document.getElementById("invoiceOutput");

    output.innerHTML = `
        <h1>INVOICE</h1>

        <h2>${escapeHTML(company)}</h2>

        <p>${escapeHTML(companyAddress)}</p>
        <p>Phone: ${escapeHTML(companyPhone)}</p>
        <p>Email: ${escapeHTML(companyEmail)}</p>

        <hr>

        <h3>Customer Details</h3>

        <p>Name: ${escapeHTML(customer)}</p>
        <p>Address: ${escapeHTML(customerAddress)}</p>
        <p>Phone: ${escapeHTML(customerPhone)}</p>
        <p>Email: ${escapeHTML(customerEmail)}</p>

        <h3>Invoice Information</h3>

        <p>Invoice Number: ${escapeHTML(invoiceNumber)}</p>
        <p>Invoice Date: ${escapeHTML(invoiceDate)}</p>
        <p>Due Date: ${escapeHTML(dueDate)}</p>

        <h3>Product Information</h3>

        <table>
            <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
            </tr>

            ${productTable}

        </table>

        <h3>Payment Summary</h3>

        <p>Subtotal: ₹${totals.subtotal.toFixed(2)}</p>

        <p>GST (${gst}%): ₹${totals.gstAmount.toFixed(2)}</p>

        <h2>Grand Total: ₹${totals.grandTotal.toFixed(2)}</h2>

        <p>Payment Method: ${escapeHTML(paymentMethod)}</p>

        <p>Payment Status: ${escapeHTML(paymentStatus)}</p>
    `;

    output.style.display = "block";

    document.getElementById("message").innerText =
        "Invoice generated successfully!";
}


// Protect user-entered text in invoice output
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        let symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return symbols[character];
    });
}


// Save Invoice
function saveInvoice() {

    if (!validateInvoice()) {
        return;
    }

    let invoice = {

        companyName: document.getElementById("companyName").value,

        customerName: document.getElementById("customerName").value,

        invoiceNumber: document.getElementById("invoiceNumber").value,

        invoiceDate: document.getElementById("invoiceDate").value,

        dueDate: document.getElementById("dueDate").value,

        gst: document.getElementById("gst").value,

        paymentMethod: document.getElementById("paymentMethod").value,

        paymentStatus: document.getElementById("paymentStatus").value,

        products: []
    };

    let rows = document.querySelectorAll(".product");

    for (let row of rows) {

        invoice.products.push({

            name: row.querySelector(".name").value,

            quantity: row.querySelector(".quantity").value,

            price: row.querySelector(".price").value
        });
    }

    try {

        localStorage.setItem("myInvoice", JSON.stringify(invoice));

        document.getElementById("message").innerText =
            "Invoice saved successfully!";

    } catch (error) {

        alert("Unable to save invoice");
    }
}


// Print Invoice
function printInvoice() {

    if (!validateInvoice()) {
        return;
    }

    generateInvoice();

    window.print();
}


// Clear Form
function clearForm() {

    let confirmClear = confirm("Do you want to clear all details?");

    if (!confirmClear) {
        return;
    }

    document.querySelectorAll("input, textarea").forEach(function(item) {
        item.value = "";
    });

    document.getElementById("gst").value = 18;

    document.getElementById("paymentMethod").value = "";

    document.getElementById("paymentStatus").value = "Unpaid";

    document.getElementById("products").innerHTML = "";

    document.getElementById("invoiceOutput").innerHTML = "";

    document.getElementById("invoiceOutput").style.display = "none";

    document.getElementById("message").innerText = "";

    document.getElementById("subtotal").innerText = "0.00";

    document.getElementById("gstAmount").innerText = "0.00";

    document.getElementById("grandTotal").innerText = "0.00";

    addProduct();
}


// Start with one product row
addProduct();
