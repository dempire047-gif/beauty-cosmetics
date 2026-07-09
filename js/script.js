/* ==========================================
   BEAUTY COSMETICS PRO SCRIPT
========================================== */

// ==============================
// PRODUCTS
// ==============================

const products = [

{
    id:1,
    name:"Body Oil",
    price:15000,
    category:"body",
    image:"images/oil.jpg",
    description:"Premium body oil for soft and glowing skin."
},

{
    id:2,
    name:"Bath Gel",
    price:12000,
    category:"body",
    image:"images/bathgel.jpg",
    description:"Refreshing bath gel for everyday use."
},

{
    id:3,
    name:"Body Lotion",
    price:18000,
    category:"body",
    image:"images/lotion.jpg",
    description:"Moisturizing lotion suitable for all skin types."
},

{
    id:4,
    name:"Dishwashing Liquid",
    price:10000,
    category:"home",
    image:"images/dishsoap.jpg",
    description:"Powerful dishwashing liquid that removes grease easily."
}

];


// ==============================
// ELEMENTS
// ==============================

const menuToggle = document.getElementById("menu-toggle");

const navbar = document.getElementById("navbar");

const cartIcon = document.getElementById("cart-icon");

const cartBox = document.getElementById("cart-box");

const cartItemsContainer = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");


/* ==========================================
   LOAD CART FROM STORAGE
========================================== */

let savedCart = localStorage.getItem("cart");


let cart = savedCart 
? JSON.parse(savedCart)
: [];


// ==============================
// MOBILE MENU
// ==============================

menuToggle.addEventListener("click",function(){

    navbar.classList.toggle("show");

});


// ==============================
// CART OPEN / CLOSE
// ==============================

cartIcon.addEventListener("click",function(){

    cartBox.classList.toggle("show");

});

/* ==========================================
   ADD TO CART
========================================== */

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach((button,index)=>{

    button.addEventListener("click",()=>{

        addToCart(products[index]);

    });

});


function addToCart(product){

    const existing = cart.find(item => item.id === product.id);

    if(existing){

        existing.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });

    }

    saveCart();

updateCart();

showNotification(
product.name + " imeongezwa kwenye cart 🛒"
);

cartBox.classList.add("show");

}

/* ==========================================
   SAVE CART
========================================== */

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

/* ==========================================
   UPDATE CART
========================================== */

function updateCart(){

    cartItemsContainer.innerHTML="";

    let total=0;

    cartCount.textContent=0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartCount.textContent =
        Number(cartCount.textContent)+item.quantity;

        cartItemsContainer.innerHTML += `

<div class="cart-item">

    <img src="${item.image}" alt="${item.name}">

    <div class="cart-info">

        <h4>${item.name}</h4>

        <p>TSh ${item.price.toLocaleString()}</p>

        <div class="qty-box">

            <button onclick="decreaseQuantity(${index})">−</button>

            <span>${item.quantity}</span>

            <button onclick="increaseQuantity(${index})">+</button>

        </div>

    </div>

    <button class="remove-btn"
            onclick="removeProduct(${index})">

        <i class="fas fa-trash"></i>

    </button>

</div>

`;

    });

    cartTotal.textContent =
    "Total : TSh " + total;

}

/* ==========================================
   START WEBSITE
========================================== */

updateCart();

/* ==========================================
   QUICK VIEW
========================================== */

const popup = document.getElementById("product-popup");
const popupImage = document.getElementById("popup-image");
const popupName = document.getElementById("popup-name");
const popupPrice = document.getElementById("popup-price");
const popupDescription = document.getElementById("popup-description");
const popupAddCart = document.getElementById("popup-add-cart");
const closePopup = document.getElementById("close-popup");

const viewButtons = document.querySelectorAll(".view-btn");

let currentProduct = null;

viewButtons.forEach((button,index)=>{

    button.addEventListener("click",()=>{

        currentProduct = products[index];

        popupImage.src = currentProduct.image;

        popupName.textContent = currentProduct.name;

        popupPrice.textContent =
        "TSh " + currentProduct.price.toLocaleString();

        popupDescription.textContent =
        currentProduct.description;

        popup.classList.add("show");

    });

});

closePopup.addEventListener("click",()=>{

    popup.classList.remove("show");

});

window.addEventListener("click",(e)=>{

    if(e.target===popup){

        popup.classList.remove("show");

    }

});

popupAddCart.addEventListener("click",()=>{

    if(currentProduct){

        addToCart(currentProduct);

        popup.classList.remove("show");

    }

});

/* ==========================================
   PRODUCT SEARCH
========================================== */

const searchInput =
document.getElementById("search-input");

const productCards =
document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();

    productCards.forEach((card)=>{

        const title =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if(title.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

/* ==========================================
   CATEGORY FILTER
========================================== */

const categoryButtons =
document.querySelectorAll(".category-btn");

categoryButtons.forEach((button)=>{

    button.addEventListener("click",()=>{

        categoryButtons.forEach((btn)=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category =
        button.dataset.category;

        productCards.forEach((card)=>{

            if(category==="all"){

                card.style.display="block";

            }

            else if(
                card.dataset.category===category
            ){

                card.style.display="block";

            }

            else{

                card.style.display="none";

            }

        });

    });

});

/* ==========================================
   INCREASE QUANTITY
========================================== */

function increaseQuantity(index){

    cart[index].quantity++;

    saveCart();

    updateCart();

}


/* ==========================================
   DECREASE QUANTITY
========================================== */

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    saveCart();

    updateCart();

}


/* ==========================================
   REMOVE PRODUCT
========================================== */

function removeProduct(index){

    cart.splice(index,1);

    saveCart();

    updateCart();

}

/* ==========================================
   WHATSAPP CHECKOUT
========================================== */

const checkoutBtn =
document.getElementById("checkout-btn");


checkoutBtn.addEventListener("click",()=>{


    if(cart.length === 0){

        alert("Cart yako iko tupu!");

        return;

    }


    let message =
    "Hello Beauty Cosmetics,%0A%0A";

    message +=
    "Nataka kuagiza bidhaa hizi:%0A%0A";


    let total = 0;


    cart.forEach((item)=>{


        message +=

        "🛍️ " +
        item.name +

        " x " +

        item.quantity +

        " = TSh " +

        (item.price * item.quantity)
        .toLocaleString()

        +

        "%0A";


        total +=
        item.price * item.quantity;


    });


    message +=

    "%0A💰 Total: TSh " +

    total.toLocaleString();


    message +=

    "%0A%0AAsante.";

    /* ==========================
   SAVE ORDER HISTORY
========================== */

let orders =
JSON.parse(localStorage.getItem("orders")) || [];

orders.push({

    id: Date.now(),

    date: new Date().toLocaleString(),

    items: [...cart],

    total: total,

    status: "Pending"

});

localStorage.setItem(

    "orders",

    JSON.stringify(orders)

);

    const phone =
    "255683576750";


    const whatsappURL =

    "https://wa.me/" +

    phone +

    "?text=" +

    message;


    window.open(
        whatsappURL,
        "_blank"
    );


});

/* ==========================================
   INITIAL LOAD
========================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

    updateCart();

});

/* ==========================================
   CART NOTIFICATION
========================================== */

function showNotification(message){

    const notify =
    document.createElement("div");


    notify.className =
    "notification";


    notify.textContent =
    message;


    document.body.appendChild(notify);


    setTimeout(()=>{

        notify.remove();

    },2500);

}

/* ==========================================
   USER AUTHENTICATION SYSTEM
========================================== */


// BUTTONS

const loginBtn =
document.getElementById("login-btn");

const signupBtn =
document.getElementById("signup-btn");


// POPUPS

const loginPopup =
document.getElementById("login-popup");

const signupPopup =
document.getElementById("signup-popup");


// CLOSE BUTTONS

const closeLogin =
document.getElementById("close-login");

const closeSignup =
document.getElementById("close-signup");


// SWITCH LINKS

const openSignup =
document.getElementById("open-signup");

const openLogin =
document.getElementById("open-login");



// ==============================
// OPEN LOGIN
// ==============================

loginBtn.addEventListener("click",()=>{

    loginPopup.classList.add("show");

});


// ==============================
// OPEN SIGNUP
// ==============================

signupBtn.addEventListener("click",()=>{

    signupPopup.classList.add("show");

});


// ==============================
// CLOSE
// ==============================

closeLogin.addEventListener("click",()=>{

    loginPopup.classList.remove("show");

});


closeSignup.addEventListener("click",()=>{

    signupPopup.classList.remove("show");

});



// ==============================
// SWITCH POPUPS
// ==============================

openSignup.addEventListener("click",()=>{

    loginPopup.classList.remove("show");

    signupPopup.classList.add("show");

});


openLogin.addEventListener("click",()=>{

    signupPopup.classList.remove("show");

    loginPopup.classList.add("show");

});

/* ==========================================
   REGISTER USER
========================================== */


const signupSubmit =
document.getElementById("signup-submit");


signupSubmit.addEventListener("click",()=>{


    const name =
    document.getElementById("signup-name").value;


    const email =
    document.getElementById("signup-email").value;


    const password =
    document.getElementById("signup-password").value;



    if(
        name==="" ||
        email==="" ||
        password===""

    ){

        alert("Jaza taarifa zote");

        return;

    }



    const user = {

        name:name,

        email:email,

        password:password

    };



    localStorage.setItem(

        "user",

        JSON.stringify(user)

    );



    alert("Account imetengenezwa vizuri 💗");



    signupPopup.classList.remove("show");


});

/* ==========================================
   LOGIN USER
========================================== */


const loginSubmit =
document.getElementById("login-submit");


loginSubmit.addEventListener("click",()=>{


    const email =
    document.getElementById("login-email").value;


    const password =
    document.getElementById("login-password").value;



    const savedUser =
    JSON.parse(localStorage.getItem("user"));



    if(!savedUser){

        alert("Huna account bado");

        return;

    }



    if(

        email===savedUser.email &&

        password===savedUser.password

    ){

        alert(
        "Karibu "+savedUser.name+" 💗"
        );


        localStorage.setItem(
            "loggedIn",
            "true"
        );


        loginPopup.classList.remove("show");


    }

    else{

        alert(
        "Email au password sio sahihi"
        );

    }


});

/* ==========================================
   USER PROFILE DISPLAY
========================================== */


const userArea =
document.getElementById("user-area");


function checkUserLogin(){

    const loggedIn = localStorage.getItem("loggedIn");

    const user = JSON.parse(localStorage.getItem("user"));

    if(loggedIn === "true" && user){

        userArea.innerHTML = `
            <button id="account-btn">
                Hi, ${user.name} 👋
            </button>
        `;

        const accountBtn = document.getElementById("account-btn");

        accountBtn.addEventListener("click", openDashboard);

    }

}



checkUserLogin();

/* ==========================================
   CUSTOMER DASHBOARD SYSTEM
========================================== */

const dashboardPopup =
document.getElementById("dashboard-popup");

const closeDashboard =
document.getElementById("close-dashboard");

const dashboardLogout =
document.getElementById("dashboard-logout");



/* ==========================================
   OPEN CUSTOMER DASHBOARD
========================================== */

function openDashboard(){

    const user =
    JSON.parse(localStorage.getItem("user"));

    if(!user){

        alert("Tafadhali login kwanza 💗");
        return;

    }

    const dashboardName =
    document.getElementById("dashboard-name");

    const dashboardEmail =
    document.getElementById("dashboard-email");

    const dashboardItems =
    document.getElementById("dashboard-items");

    const dashboardTotal =
    document.getElementById("dashboard-total");


    dashboardName.textContent =
    user.name;

    dashboardEmail.textContent =
    user.email;


    let items = 0;
    let total = 0;

    cart.forEach((item)=>{

        items += item.quantity;
        total += item.price * item.quantity;

    });


    dashboardItems.textContent = items;
    dashboardTotal.textContent = total.toLocaleString();

loadOrderHistory();
    dashboardPopup.classList.add("show");

}



/* ==========================================
   DISPLAY ORDER HISTORY
========================================== */

function loadOrderHistory(){

    const orderList =
    document.getElementById("order-list");

    const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

    orderList.innerHTML = "";

    if(orders.length === 0){

        orderList.innerHTML = `
            <p>No orders yet 📦</p>
        `;

        return;

    }

    orders.forEach((order)=>{

    let productsHTML = "";

    order.items.forEach((item)=>{

        productsHTML += `

        <p>

        🛍️ ${item.name}

        x${item.quantity}

        </p>

        `;

    });

    orderList.innerHTML += `

    <div class="order-card">

        <h4>

        Order #${String(order.id).slice(-6)}

        </h4>

        <p>

        📅 ${order.date}

        </p>

        ${productsHTML}

        <p>

        <strong>Total:</strong>

        TSh ${order.total.toLocaleString()}

        </p>

        <p class="order-status">

        🟡 ${order.status}

        </p>

    </div>

    `;

});

}

/* ==========================================
   CLOSE DASHBOARD
========================================== */

closeDashboard.addEventListener("click",()=>{

    dashboardPopup.classList.remove("show");

});


/* ==========================================
   LOGOUT
========================================== */

dashboardLogout.addEventListener("click",()=>{

    localStorage.removeItem("loggedIn");

    location.reload();

});

updateCart();

checkUserLogin();

/* ==========================================
   SIMPLE WISHLIST SYSTEM
========================================== */
const wishlistCount =
document.getElementById("wishlist-count");

function updateWishlistCount(){

    wishlistCount.textContent =
    wishlist.length;

}

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];


const wishlistButtons =
document.querySelectorAll(".wishlist-btn");


wishlistButtons.forEach((button)=>{

    const id = button.dataset.id;

    if(wishlist.includes(id)){

        button.innerHTML = "❤️";
        button.classList.add("active");

    }

    button.addEventListener("click",()=>{

        if(wishlist.includes(id)){

            wishlist =
            wishlist.filter(item=>item!==id);

            button.innerHTML = "🤍";
            button.classList.remove("active");

        }

        else{

            wishlist.push(id);

            button.innerHTML = "❤️";
            button.classList.add("active");

        }

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );
updateWishlistCount();
    });

});
updateWishlistCount();

function showWishlist(){


    const wishlistBox =
    document.getElementById("wishlist-box");


    const wishlistItems =
    document.getElementById("wishlist-items");


    wishlistItems.innerHTML="";


    wishlist.forEach((id)=>{


        const product =
        products.find(item=>item.id == id);



        if(product){


            wishlistItems.innerHTML += `


            <div class="wishlist-item">


                <img src="${product.image}">


                <div>

                    <h4>
                    ${product.name}
                    </h4>


                    <p>
                    TSh ${product.price}
                    </p>


                    <button 
                    class="remove-wishlist"
                    data-id="${product.id}">

                    Remove

                    </button>


                </div>


            </div>


            `;


        }


    });


    wishlistBox.classList.add("show");


}

document.addEventListener("click",(e)=>{


    if(e.target.closest(".wishlist-icon")){

        showWishlist();

    }


});

document.addEventListener("click",(e)=>{

    if(!e.target.classList.contains("remove-wishlist")) return;

    const id = Number(e.target.dataset.id);

    wishlist = wishlist.filter(item => Number(item) !== id);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistCount();

    showWishlist();

});

const closeWishlist =
document.getElementById("close-wishlist");


const wishlistBox =
document.getElementById("wishlist-box");


closeWishlist.addEventListener("click",()=>{


    wishlistBox.classList.remove("show");


});

/* ==========================================
   DASHBOARD TABS
========================================== */

const tabButtons =
document.querySelectorAll(".tab-btn");

const tabContents =
document.querySelectorAll(".tab-content");


tabButtons.forEach((button)=>{

    button.addEventListener("click",()=>{

        tabButtons.forEach((btn)=>{

            btn.classList.remove("active");

        });


        tabContents.forEach((tab)=>{

            tab.classList.remove("active");

        });


        button.classList.add("active");


        const tabId =
        button.dataset.tab + "-tab";


        document
        .getElementById(tabId)
        .classList.add("active");


    });

});