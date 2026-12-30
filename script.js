/*=========================================
            LOADING SCREEN
=========================================*/

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(function () {

        loader.style.opacity = "0";

        setTimeout(function () {

            loader.style.display = "none";

        }, 1000);

    }, 2000);

});

/*=========================================
        BACK TO TOP BUTTON
=========================================*/

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*=========================================
        NAVIGATION SCROLL
=========================================*/

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        nav.classList.add("scrolled");

    }else{

        nav.classList.remove("scrolled");

    }

});
/*=========================================
        FADE IN ANIMATION
=========================================*/

const fadeElements = document.querySelectorAll(".fade-in");

if (fadeElements.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });

    fadeElements.forEach(element => {

        observer.observe(element);

    });

}

/*=========================================
        PROFESSIONAL LIGHTBOX
=========================================*/
const spinner = document.querySelector(".loading-spinner");
const galleryImages = document.querySelectorAll(".gallery-grid img");

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");

const closeModal = document.querySelector(".close-modal");
const prevBtn = document.querySelector(".prev-image");
const nextBtn = document.querySelector(".next-image");

let currentImage = 0;

function openModal(index){

    currentImage = index;

    const clickedImage = galleryImages[currentImage];

    const rect = clickedImage.getBoundingClientRect();

   if (spinner) {

    spinner.style.display = "block";

}

modalImage.style.opacity = "0";

modalImage.src=clickedImage.src;

modalImage.onload=()=>{

    if (spinner) {

    spinner.style.display = "none";

}

    modalImage.style.opacity="1";

}

    imageModal.classList.add("active");
    document.body.classList.add("modal-open");

    /* Start from clicked image position */

    modalImage.style.transition = "none";

    modalImage.style.left = rect.left + "px";
    modalImage.style.top = rect.top + "px";

    modalImage.style.width = rect.width + "px";
    modalImage.style.height = rect.height + "px";

    modalImage.style.transform = "none";

    requestAnimationFrame(()=>{

        modalImage.style.transition = "all .45s ease";

        modalImage.style.left = "50%";
        modalImage.style.top = "50%";

        modalImage.style.width = "80%";
        modalImage.style.height = "auto";

        modalImage.style.transform = "translate(-50%,-50%)";

    });

}

function closeLightbox(){

    const clickedImage = galleryImages[currentImage];

    const rect = clickedImage.getBoundingClientRect();

    modalImage.style.left = rect.left + "px";
    modalImage.style.top = rect.top + "px";

    modalImage.style.width = rect.width + "px";
    modalImage.style.height = rect.height + "px";

    modalImage.style.transform = "none";

    setTimeout(()=>{

        imageModal.classList.remove("active");
        document.body.classList.remove("modal-open");

    },400);

}

galleryImages.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        openModal(index);

    });

});

if (nextBtn) {

    nextBtn.addEventListener("click",(e)=>{

        e.stopPropagation();

        currentImage++;

        if(currentImage>=galleryImages.length){

            currentImage=0;

        }

        modalImage.src=galleryImages[currentImage].src;

    });

}

if (prevBtn) {
    prevBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    currentImage--;

    if(currentImage<0){

        currentImage=galleryImages.length-1;

    }

    modalImage.src = galleryImages[currentImage].src;

});
}
if (closeModal) {

    closeModal.addEventListener("click", closeLightbox);

}

if (imageModal) {

    imageModal.addEventListener("click", (e) => {

        if (e.target === imageModal) {

            closeLightbox();

        }

    });

}

document.addEventListener("keydown", (e) => {

    if (!imageModal) return;

    if (!imageModal.classList.contains("active")) return;

    if (e.key === "Escape") {

        closeLightbox();

    }

    if (e.key === "ArrowRight" && nextBtn) {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft" && prevBtn) {

        prevBtn.click();

    }

});

if (modalImage) {

    let touchStartX = 0;

    modalImage.addEventListener("touchstart", (e) => {

        touchStartX = e.touches[0].clientX;

    });

    modalImage.addEventListener("touchend", (e) => {

        const touchEndX = e.changedTouches[0].clientX;

        if (touchStartX - touchEndX > 50) {

            if (nextBtn) nextBtn.click();

        }

        if (touchEndX - touchStartX > 50) {

            if (prevBtn) prevBtn.click();

        }

    });

}
/*=========================================
        MOBILE MENU
=========================================*/

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click",()=>{
        const navItems = document.querySelectorAll("#navLinks a");

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuToggle.innerHTML="☰";

    });

});

        navLinks.classList.toggle("active");

        if(navLinks.classList.contains("active")){

            menuToggle.textContent="✕";
menuToggle.style.transform="rotate(180deg)";

        }else{

            menuToggle.textContent="☰";
menuToggle.style.transform="rotate(0deg)";

        }

    });

}

/*=========================================
        MENU CATEGORY FILTER
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    // Run only on the menu page
    if (!document.body.classList.contains("menu-page")) {
        return;
    }

    // Read the selected category from the URL
    const params = new URLSearchParams(window.location.search);

    let category = params.get("category") || "all";

    // Available menu categories
    const categories = ["tea", "milkshakes", "snacks"];

    // Handle invalid category values
    if (!categories.includes(category)) {
        category = "all";
    }

    // Select the menu hero
    const hero = document.getElementById("menuHero");

    // Show or hide the hero
    if (hero) {
        hero.classList.toggle(
            "hidden-category",
            category !== "all"
        );
    }

    // Adjust spacing when one category is selected
    document.body.classList.toggle(
        "category-selected",
        category !== "all"
    );

    // Show only the selected food category
    categories.forEach(function (item) {

        const section = document.getElementById(item);

        if (section) {

            const hideSection =
                category !== "all" && category !== item;

            section.classList.toggle(
                "hidden-category",
                hideSection
            );

            section.hidden = hideSection;

        }

    });

    // Highlight the selected category button
    const filterButtons = document.querySelectorAll(
        ".menu-filter .filter-btn"
    );

    filterButtons.forEach(function (button) {

        const isActive =
            button.dataset.category === category;

        button.classList.toggle("active", isActive);

        if (isActive) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }

    });

});
/*=========================================
        ADD PRODUCTS TO SHOPPING CART
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    const orderButtons = document.querySelectorAll(
        ".menu-item .menu-order-btn"
    );

    orderButtons.forEach(function (button) {

        let feedbackTimer;

        button.addEventListener("click", function (e) {

            e.preventDefault();

            try {

                const product = button.closest(".menu-item");

                const name = product.querySelector("h3")
                    .textContent.trim();

                const price = Number(
                    product.querySelector("span")
                        .textContent.replace("₹", "").trim()
                );

                const image = product.querySelector("img")
                    .getAttribute("src");

                if (!name || !Number.isFinite(price) || price < 0) {
                    throw new Error("Invalid product details.");
                }

                let cart = JSON.parse(
                    localStorage.getItem("mrChaiCart") || "[]"
                );

                const existingProduct = cart.find(
                    item => item.name === name
                );

                if (existingProduct) {

                    existingProduct.quantity =
                        Number(existingProduct.quantity) + 1;

                } else {

                    cart.push({
                        name: name,
                        price: price,
                        image: image,
                        quantity: 1
                    });

                }

                localStorage.setItem(
                    "mrChaiCart",
                    JSON.stringify(cart)
                );

                updateCartCount();

                button.textContent = "✓ Added to Cart";
                button.classList.add("added");

                clearTimeout(feedbackTimer);

                feedbackTimer = setTimeout(function () {

                    button.textContent = "Order Now";
                    button.classList.remove("added");

                }, 1500);

            } catch (error) {

                console.error("Cart error:", error);

                alert("Unable to add product to cart. Please try again.");

            }

        });

    });

});

/*=========================================
        DISPLAY SHOPPING CART
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    const cartItems = document.getElementById("cartItems");
    const cartStatus = document.getElementById("cartStatus");

    if (!cartItems || !cartStatus) return;

    function displayCart() {

        try {

            const cart = JSON.parse(
                localStorage.getItem("mrChaiCart") || "[]"
            );

            cartItems.innerHTML = "";

            updateOrderSummary(cart);

            /* Empty Cart */

            if (cart.length === 0) {

                cartStatus.hidden = false;
                cartStatus.textContent = "Your cart is empty.";

                return;

            }

            cartStatus.hidden = true;

            cart.forEach(function (item) {

                /* Cart Product Container */

                const cartItem = document.createElement("div");

                cartItem.className = "cart-item";

                /* Product Image */

                const image = document.createElement("img");

                image.src = item.image;
                image.alt = item.name;

                /* Product Details */

                const details = document.createElement("div");

                details.className = "cart-item-details";

                const name = document.createElement("h3");

                name.textContent = item.name;

                const unitPrice = document.createElement("p");

                unitPrice.textContent = "Price: ₹" + item.price;

                /* Quantity Container */

                const quantityBox = document.createElement("div");

                quantityBox.className = "cart-quantity";

                /* Minus Button */

                const minusButton = document.createElement("button");

                minusButton.type = "button";
                minusButton.className = "quantity-btn";
                minusButton.textContent = "−";

                minusButton.setAttribute(
                    "aria-label",
                    "Decrease quantity of " + item.name
                );

                minusButton.addEventListener("click", function () {

                    changeQuantity(item.name, -1);

                });

                /* Quantity Number */

                const quantityNumber = document.createElement("span");

                quantityNumber.className = "quantity-number";

                quantityNumber.textContent = item.quantity;

                /* Plus Button */

                const plusButton = document.createElement("button");

                plusButton.type = "button";
                plusButton.className = "quantity-btn";
                plusButton.textContent = "+";

                plusButton.setAttribute(
                    "aria-label",
                    "Increase quantity of " + item.name
                );

                plusButton.addEventListener("click", function () {

                    changeQuantity(item.name, 1);

                });

                /* Add Quantity Controls */

                quantityBox.append(
                    minusButton,
                    quantityNumber,
                    plusButton
                );

                /* Calculate Product Amount */

                const price = document.createElement("div");

                price.className = "cart-item-price";

                price.textContent =
                    "₹" + (item.price * item.quantity);

                /* Display Complete Product */

                details.append(
                    name,
                    unitPrice,
                    quantityBox
                );

                cartItem.append(
                    image,
                    details,
                    price
                );

                cartItems.appendChild(cartItem);

            });

        } catch (error) {

            console.error("Cart display error:", error);

            cartItems.innerHTML = "";

            updateOrderSummary([]);

            cartStatus.hidden = false;
            cartStatus.textContent = "Unable to load your cart.";

        }

    }

    /*=========================================
            CHANGE PRODUCT QUANTITY
    =========================================*/

    function changeQuantity(productName, change) {

        try {

            let cart = JSON.parse(
                localStorage.getItem("mrChaiCart") || "[]"
            );

            const product = cart.find(function (item) {

                return item.name === productName;

            });

            if (!product) return;

            product.quantity = Number(product.quantity) + change;

            /* Remove Product When Quantity Reaches Zero */

            cart = cart.filter(function (item) {

                return item.quantity > 0;

            });

            /* Save Updated Cart */

            localStorage.setItem(
                "mrChaiCart",
                JSON.stringify(cart)
            );

            /* Refresh Cart And Navigation Count */

            displayCart();

            updateCartCount();

        } catch (error) {

            console.error("Quantity error:", error);

            alert("Unable to update product quantity.");

        }

    }

    /*=========================================
            DISPLAY SAVED CART
    =========================================*/

    displayCart();

    /*=========================================
        REFRESH CART WHEN RETURNING TO PAGE
    =========================================*/

    window.addEventListener("pageshow", function () {

        displayCart();

    });

    /*=========================================
        SYNCHRONIZE CART ACROSS BROWSER TABS
    =========================================*/

    window.addEventListener("storage", function (event) {

        if (event.key === "mrChaiCart" || event.key === null) {

            displayCart();

        }

    });

});

/*=========================================
        UPDATE SHOPPING CART COUNT
=========================================*/

function updateCartCount() {

    const cartCountElements =
        document.querySelectorAll(".cart-count");

    if (cartCountElements.length === 0) return;

    try {

        const cart = JSON.parse(
            localStorage.getItem("mrChaiCart") || "[]"
        );

        const totalQuantity = cart.reduce(function (total, item) {

            return total + Number(item.quantity);

        }, 0);

        cartCountElements.forEach(function (element) {

            element.textContent = totalQuantity;

        });

    } catch (error) {

        console.error("Cart count error:", error);

    }

}

/* Update Count When Page Opens */

document.addEventListener(
    "DOMContentLoaded",
    updateCartCount
);

/* Refresh Count When Returning To Page */

window.addEventListener(
    "pageshow",
    updateCartCount
);

/* Synchronize Cart Count Across Browser Tabs */

window.addEventListener("storage", function (event) {

    if (event.key === "mrChaiCart" || event.key === null) {

        updateCartCount();

    }

});

/*=========================================
        AUTOMATIC ORDER SUMMARY
=========================================*/

function updateOrderSummary(cart) {

    const orderSummary = document.getElementById("orderSummary");
    const totalItems = document.getElementById("totalItems");
    const subtotal = document.getElementById("subtotal");
    const grandTotal = document.getElementById("grandTotal");

    if (!orderSummary || !totalItems || !subtotal || !grandTotal) {

        return;

    }

    /* Calculate Total Quantity */

    const quantity = cart.reduce(function (total, item) {

        return total + Number(item.quantity);

    }, 0);

    /* Calculate Total Price */

    const totalPrice = cart.reduce(function (total, item) {

        return total + (item.price * item.quantity);

    }, 0);

    /* Display Updated Values */

    totalItems.textContent = quantity;

    subtotal.textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

    grandTotal.textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

    /* Hide Summary When Cart Is Empty */

    orderSummary.hidden = cart.length === 0;

}

/*=========================================
        CUSTOMER CHECKOUT PAGE
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    const checkoutForm = document.getElementById("checkoutForm");

    if (!checkoutForm) return;

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const checkoutSubmit = document.getElementById("checkoutSubmit");
    const checkoutStatus = document.getElementById("checkoutStatus");

    /*=========================================
        DELIVERY AND PICKUP OPTIONS
    =========================================*/

    const deliveryOption = document.getElementById("deliveryOption");
    const pickupOption = document.getElementById("pickupOption");

    const deliveryDetails = document.getElementById("deliveryDetails");
    const pickupDetails = document.getElementById("pickupDetails");

    const nameField = document.getElementById("customerName");
    const phoneField = document.getElementById("customerPhone");

    const addressField = document.getElementById("customerAddress");
    const landmarkField = document.getElementById("customerLandmark");

    /* Check Required Checkout Elements */

    if (
        !checkoutItems ||
        !checkoutTotal ||
        !checkoutSubmit ||
        !checkoutStatus ||
        !deliveryOption ||
        !pickupOption ||
        !deliveryDetails ||
        !pickupDetails ||
        !nameField ||
        !phoneField ||
        !addressField ||
        !landmarkField
    ) {

        console.error("Required checkout elements are missing.");

        return;

    }

    /* Update Order Type */

    function updateOrderType() {

        const isDelivery = deliveryOption.checked;

        deliveryDetails.hidden = !isDelivery;

        pickupDetails.hidden = isDelivery;

        addressField.required = isDelivery;

        addressField.disabled = !isDelivery;

        landmarkField.disabled = !isDelivery;

        checkoutStatus.textContent = "";

    }

    deliveryOption.addEventListener(
        "change",
        updateOrderType
    );

    pickupOption.addEventListener(
        "change",
        updateOrderType
    );

    updateOrderType();

    /*=========================================
            DISPLAY CHECKOUT PRODUCTS
    =========================================*/

    function displayCheckout() {

        try {

            const cart = JSON.parse(
                localStorage.getItem("mrChaiCart") || "[]"
            );

            checkoutItems.innerHTML = "";

            /* Empty Cart */

            if (cart.length === 0) {

                checkoutItems.textContent = "Your cart is empty.";

                checkoutTotal.textContent = "₹0";

                checkoutSubmit.disabled = true;

                return;

            }

            let total = 0;

            /* Display Selected Products */

            cart.forEach(function (item) {

                const amount = item.price * item.quantity;

                total += amount;

                const row = document.createElement("div");

                row.className = "checkout-item";

                const name = document.createElement("span");

                name.textContent =
                    item.name + " × " + item.quantity;

                const price = document.createElement("span");

                price.textContent = "₹" + amount;

                row.append(name, price);

                checkoutItems.appendChild(row);

            });

            /* Update Checkout Total */

            checkoutTotal.textContent =
                "₹" + total.toLocaleString("en-IN");

            checkoutSubmit.disabled = false;

        } catch (error) {

            console.error("Checkout error:", error);

            checkoutItems.innerHTML = "";

            checkoutTotal.textContent = "₹0";

            checkoutSubmit.disabled = true;

            checkoutStatus.style.color = "#FF4D4D";

            checkoutStatus.textContent =
                "Unable to load your order.";

        }

    }

 /*=========================================
        PLACE ORDER VIA WHATSAPP
=========================================*/

checkoutForm.addEventListener("submit", function (e) {

    e.preventDefault();

    checkoutStatus.style.color = "#FF4D4D";

    try {

        /* Retrieve Shopping Cart */

        const cart = JSON.parse(
            localStorage.getItem("mrChaiCart") || "[]"
        );

        /* Check Cart */

        if (!Array.isArray(cart) || cart.length === 0) {

            checkoutStatus.textContent =
                "Your cart is empty. Please add products.";

            return;

        }

        /* Customer Details */

        const customerName = nameField.value.trim();

        const customerPhone = phoneField.value.trim();

        const customerAddress = addressField.value.trim();

        const customerLandmark = landmarkField.value.trim();

        /* Validate Customer Name */

        if (customerName === "") {

            checkoutStatus.textContent =
                "Please enter your full name.";

            return;

        }

        /* Validate Mobile Number */

        if (!/^[0-9]{10}$/.test(customerPhone)) {

            checkoutStatus.textContent =
                "Please enter a valid 10-digit mobile number.";

            return;

        }

        /* Get Order Type */

        const isDelivery = deliveryOption.checked;

        const orderType = isDelivery
            ? "Home Delivery"
            : "Self-Pickup";

        /* Validate Delivery Address */

        if (isDelivery && customerAddress === "") {

            checkoutStatus.textContent =
                "Please enter your delivery address.";

            return;

        }

        /* Get Payment Method */

        const selectedPayment = document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

        if (!selectedPayment) {

            checkoutStatus.textContent =
                "Please select a payment method.";

            return;

        }

        const paymentMethod =
            selectedPayment.value === "cash"
                ? "Cash Payment"
                : "UPI Payment";

        /* Calculate Order Details */

        let total = 0;

        let totalItems = 0;

        let orderItems = "";

        cart.forEach(function (item, index) {

            const price = Number(item.price);

            const quantity = Number(item.quantity);

            if (
                !Number.isFinite(price) ||
                price < 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
            ) {

                throw new Error("Invalid cart item.");

            }

            const amount = price * quantity;

            total += amount;

            totalItems += quantity;

            orderItems +=
                (index + 1) + ". " +
                item.name + " × " +
                quantity + " = ₹" +
                amount + "\n";

        });

        /* Owner WhatsApp Number */

        const ownerNumber = "919398164862";

        /* Create WhatsApp Order Message */

        let message = "";

        message += "NEW ORDER - MR. CHAI\n";

        message += "------------------------\n\n";

        message += "CUSTOMER DETAILS\n";

        message += "Name: " + customerName + "\n";

        message += "Mobile: " + customerPhone + "\n";

        message += "Order Type: " + orderType + "\n\n";

        /* Delivery Or Pickup Details */

        if (isDelivery) {

            message += "DELIVERY ADDRESS\n";

            message += customerAddress + "\n";

            if (customerLandmark !== "") {

                message +=
                    "Landmark: " + customerLandmark + "\n";

            }

        } else {

            message += "PICKUP LOCATION\n";

            message +=
                "MR. CHAI, Penumuru Cross, Chittoor\n";

        }

        message += "\nORDER ITEMS\n";

        message += orderItems;

        message += "\n------------------------\n";

        message += "Total Items: " + totalItems + "\n";

        message += "Items Subtotal: ₹" + total + "\n";

        if (isDelivery) {

            message +=
                "Delivery Charges: To be confirmed\n";

        } else {

            message += "Delivery Charges: Not applicable\n";

        }

        message += "Payment Preference: " +
            paymentMethod + "\n\n";

        message +=
            "Please confirm my order, final amount and expected time.";

        /* Generate WhatsApp Link */

        const whatsappURL =
            "https://wa.me/" +
            ownerNumber +
            "?text=" +
            encodeURIComponent(message);

        /* Update Status */

        checkoutStatus.style.color = "#28A745";

        checkoutStatus.textContent =
            "Opening WhatsApp. Please press Send to submit your order.";

        /* Open WhatsApp */

        window.location.href = whatsappURL;

    } catch (error) {

        console.error("Order submission error:", error);

        checkoutStatus.style.color = "#FF4D4D";

        checkoutStatus.textContent =
            "Unable to prepare your order. Please try again.";

    }

});

    /*=========================================
            LOAD CHECKOUT PAGE
    =========================================*/

    displayCheckout();

    /* Refresh When Returning To Page */

    window.addEventListener(
        "pageshow",
        displayCheckout
    );

    /* Synchronize Cart Storage */

    window.addEventListener("storage", function (event) {

        if (event.key === "mrChaiCart" || event.key === null) {

            displayCheckout();

        }

    });

});