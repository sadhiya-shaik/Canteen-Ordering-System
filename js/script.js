// VARIABLES EXAMPLE

const variableBtn = document.getElementById("variableBtn");
const variableOutput = document.getElementById("variableOutput");

variableBtn.addEventListener("click", function () {

    variableOutput.textContent =
        "college\n" +
        "student\n" +
        "year\n\n" +
        "These are the variables declared in the above JavaScript code.";
});


// SCOPE EXAMPLE

const scopeBtn = document.getElementById("scopeBtn");
const scopeOutput = document.getElementById("scopeOutput");

scopeBtn.addEventListener("click", function () {

    scopeOutput.textContent =
        "GLOBAL VARIABLE:\n" +
        "college - It is declared outside the function, so it is a global variable.\n\n" +

        "LOCAL VARIABLE:\n" +
        "student - It is declared inside the function, so it is a local variable.\n\n" +

        "BLOCK-LOCAL VARIABLE:\n" +
        "year - It is declared inside the if block, so it is accessible only within that block.";
});



// Button event for calculating bill

const functionBtn = document.getElementById("functionBtn");

functionBtn.addEventListener("click", function () {

    let quantity = Number(
        document.getElementById("functionQuantity").value
    );

    let price = 50;

    let output = document.getElementById("functionOutput");

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {

        output.textContent =
            "Please enter a whole number between 1 and 20.";

        return;

    }

    let total = calculateBill(quantity, price);

    output.textContent =

        "Item Price: ₹" + price +

        "\nQuantity: " + quantity +

        "\nTotal Amount: ₹" + total;

});

// CLICK EVENT

let clickCount = 0;

const clickEventBtn = document.getElementById("clickEventBtn");

clickEventBtn.addEventListener("click", function () {

    clickCount++;

    document.getElementById("clickEventOutput").textContent =

        "Button clicked " + clickCount + " times.";

});


// INPUT EVENT

const liveInput = document.getElementById("liveInput");

liveInput.addEventListener("input", function (event) {

    let userText = event.target.value;

    if (userText === "") {

        document.getElementById("liveOutput").textContent =
            "Your text will appear here.";

    } else {

        document.getElementById("liveOutput").textContent =
            "You typed: " + userText;

    }

});





// MOUSEOVER EVENT

const hoverZone = document.getElementById("hoverZone");

hoverZone.addEventListener("mouseover", function () {

    hoverZone.classList.add("active");

    document.getElementById("hoverOutput").textContent =

        "Mouseover event triggered successfully!";

});


// MOUSEOUT EVENT

hoverZone.addEventListener("mouseout", function () {

    hoverZone.classList.remove("active");

    document.getElementById("hoverOutput").textContent =

        "Mouse pointer moved outside the area.";

});


// KEYDOWN EVENT

const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function (event) {

    document.getElementById("keyOutput").textContent =

        "You pressed the key: " + event.key;

});



// ALERT BOX

const alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", function () {

    alert("Welcome to Campus Bites!");

    document.getElementById("popupOutput").textContent =

        "Alert box displayed successfully.";

});


// CONFIRM BOX

const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", function () {

    let answer = confirm("Would you like to continue?");

    if (answer === true) {

        document.getElementById("popupOutput").textContent =

            "You clicked OK in the confirm box.";

    } else {

        document.getElementById("popupOutput").textContent =

            "You clicked Cancel in the confirm box.";

    }

});


// PROMPT BOX

const promptBtn = document.getElementById("promptBtn");

promptBtn.addEventListener("click", function () {

    let studentName = prompt("Please enter your name:");

    if (studentName === null) {

        document.getElementById("popupOutput").textContent =

            "You cancelled the prompt box.";

    } else {

        studentName = studentName.trim();

        document.getElementById("popupOutput").textContent =

            "Welcome, " + (studentName || "Student") + "!";

    }

});




// Creating an empty cart

let cart = [];


// Selecting cart elements

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const headerCartCount = document.getElementById("headerCartCount");

const cartTotal = document.getElementById("cartTotal");

const cartMessage = document.getElementById("cartMessage");


// Function to display cart items

function displayCart() {

    cartItems.innerHTML = "";

    let totalAmount = 0;

    let totalQuantity = 0;


    // Checking whether the cart is empty

    if (cart.length === 0) {

        cartItems.innerHTML =

            '<p class="empty-cart">Your cart is empty.</p>';

    }


    // Displaying each cart item

    cart.forEach(function (item, index) {

        totalAmount += item.price * item.quantity;

        totalQuantity += item.quantity;


        // Creating a cart row

        let row = document.createElement("div");

        row.className = "cart-row";


        // Creating item details

        let details = document.createElement("div");

        let name = document.createElement("strong");

        name.textContent = item.name;

        let quantity = document.createElement("small");

        quantity.textContent =

            "₹" + item.price + " × " + item.quantity;


        details.appendChild(name);

        details.appendChild(quantity);


        // Creating remove button

        let removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        removeBtn.className = "remove-btn";

        removeBtn.addEventListener("click", function () {

            cart.splice(index, 1);

            cartMessage.textContent =

                item.name + " removed from cart.";

            displayCart();

        });


        // Adding details to the row

        row.appendChild(details);

        row.appendChild(removeBtn);

        cartItems.appendChild(row);

    });


    // Updating cart count

    cartCount.textContent =

        totalQuantity + (totalQuantity === 1 ? " item" : " items");

    headerCartCount.textContent = totalQuantity;


    // Updating total amount

    cartTotal.textContent = "₹" + totalAmount;

}


// ADD TO CART BUTTONS

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let foodName = button.dataset.name;

        let foodPrice = Number(button.dataset.price);


        // Checking whether the item already exists

        let existingItem = cart.find(function (item) {

            return item.name === foodName;

        });


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                name: foodName,

                price: foodPrice,

                quantity: 1

            });

        }


        cartMessage.textContent =

            foodName + " added to your cart.";

        displayCart();

    });

});


// CLEAR CART BUTTON

const clearCartBtn = document.getElementById("clearCartBtn");

clearCartBtn.addEventListener("click", function () {

    cart = [];

    cartMessage.textContent =

        "Your shopping cart has been cleared.";

    displayCart();

});


// PLACE ORDER BUTTON

const orderBtn = document.getElementById("orderBtn");

orderBtn.addEventListener("click", function () {

    if (cart.length === 0) {

        cartMessage.textContent =

            "Please add food items before placing an order.";

        return;

    }


    let total = 0;

    cart.forEach(function (item) {

        total += item.price * item.quantity;

    });


    alert(

        "Your order has been placed successfully!" +

        "\nTotal Amount: ₹" + total

    );


    // Emptying cart after placing order

    cart = [];

    cartMessage.textContent =

        "Order placed successfully. Thank you!";

    displayCart();

});


const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


menuToggle.addEventListener("click", function () {

    mainNav.classList.toggle("open");

});


// Closing menu after clicking navigation link

const navLinks = document.querySelectorAll("#mainNav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("open");

    });

});

displayCart();
