let products = [];
let total = 0;

let isLoggedIn = false;
let currentCode = "";
let loginUser = document.querySelector(".login-section");
let loginBtn = document.querySelector(".login-btn");
let loginWeb = document.querySelector(".login-web");
let inputUserName = document.querySelector(".user-name");
let inputPassword = document.querySelector(".password");
let usersPasswords = [
    {
        userName:"admin",
        password:"0000",
        role:"admin",
    },

    {
        userName:"cashier",
        password:"1111",
        role:"cashier",
    },

    {
        userName:"store",
        password:"2222",
        role:"store",
    },
];


let logoutBtn = document.querySelector(".logout-btn");


let adminBtn = document.querySelector(".admin-btn");
let cashierBtn = document.querySelector(".cashier-btn");
let storeBtn = document.querySelector(".store-btn");

let admin = document.querySelector(".admin");
let inputProductName = document.querySelector(".product-name");
let inputProductPrice = document.querySelector(".product-price");
let inputProductQuantity = document.querySelector(".product-quantity");
let addBtn = document.querySelector(".add-product");
let containerProduct = document.querySelector(".container-product");
let checkEmpty = document.querySelector(".check-empty");
let totalMoney = document.querySelector(".total-money");
let inputDiscount = document.querySelector(".discount");



function login(){
    let userNameCode = inputUserName.value;
    let passwordCode = inputPassword.value;

    if(userNameCode === "admin" && passwordCode === "0000"){
        isLoggedIn = true;
        currentCode = "0000";
        loginUser.style.display = "none";
        cashier.style.display = "none";
        store.style.display = "none";
        admin.style.display = "block";
    }

    else if(userNameCode === "cashier" && passwordCode === "1111"){
        isLoggedIn = true;
        currentCode = "1111";
        loginUser.style.display = "none";
        cashier.style.display = "block";
        store.style.display = "none";
        admin.style.display = "none";
    }

    else if(userNameCode === "store" && passwordCode === "2222"){
        isLoggedIn = true;
        currentCode = "2222";
        loginUser.style.display = "none";
        cashier.style.display = "none";
        store.style.display = "block";
        admin.style.display = "none";
    }

    else {
        alert("بيانات الدخول غير صحيحة!");
    }

};

loginWeb.onclick = login;


logoutBtn.onclick = function(){
    isLoggedIn = false;
    currentCode = "";
    loginUser.style.display = "flex";
    cashier.style.display = "none";
    store.style.display = "none";
    admin.style.display = "none";
    inputPassword.value ="";
    inputUserName.value ="";
};

function showProductsInAdmin() {
    containerProduct.textContent = "";
    for (let i = 0; i < products.length; i++) {
        let DivProducts = document.createElement("div");
        containerProduct.appendChild(DivProducts);
        DivProducts.textContent = (`Name:${products[i].name} && Price:${products[i].price} && Quantity:${products[i].quantity}`);
    };
    
};

adminBtn.onclick = function () {
    if(isLoggedIn && currentCode === "0000"){
        admin.style.display ="block";
        cashier.style.display ="none";
        store.style.display ="none";
    }
    
    else {
        alert("عذراً، هذا الرمز لا يمتلك صلاحية الدخول لصفحة الإدارة!");
    }

};


addBtn.onclick = function () {
    if (!inputProductName.value || !inputProductPrice.value || !inputProductQuantity.value) {
        checkEmpty.textContent = "Please fill in the fields";
        return;
    }

    checkEmpty.textContent = "";

    let foundProduct = products.find(p => p.name === inputProductName.value);

    if(foundProduct){
        foundProduct.quantity += Number(inputProductQuantity.value);
    }

    else{
        products.push({
        name: inputProductName.value,
        price: inputProductPrice.value,
        quantity:Number (inputProductQuantity.value),
        });

    }

    containerProduct.textContent = "";


    showProductsInAdmin();
    showProductsInStore();

    inputProductName.value = "";
    inputProductPrice.value = "";
    inputProductQuantity.value = "";
};

let cashier = document.querySelector(".cashier");
let containerCashire = document.querySelector(".container-cashire");
let empty = document.querySelector(".empty");

cashierBtn.onclick = function () {
    if(isLoggedIn && currentCode === "1111"){
        admin.style.display ="none";
        cashier.style.display ="block";
        store.style.display ="none";
    }
    
    else {
        alert("عذراً، هذا الرمز لا يمتلك صلاحية الدخول لصفحة الإدارة!");
    }


    containerCashire.textContent = "";
    empty.textContent = "";

    for (let j = 0; j < products.length; j++) {
        let productsBox = document.createElement("div");
        productsBox.className = "product-box";

        let nameProductP = document.createElement("p");
        let priceProductP = document.createElement("p");
        let quantityProductP = document.createElement("p");
        let addToCartBtn = document.createElement("button");

        nameProductP.textContent = `Name: ${products[j].name}`;
        priceProductP.textContent = `Price: ${products[j].price}`;
        quantityProductP.textContent = `quantity: ${products[j].quantity}`;
        addToCartBtn.textContent = "Add To Cart";

        productsBox.appendChild(nameProductP);
        productsBox.appendChild(priceProductP);
        productsBox.appendChild(quantityProductP);
        productsBox.appendChild(addToCartBtn);

        containerCashire.appendChild(productsBox);

        addToCartBtn.onclick = function () {
            if (products[j].quantity !== 0) {
                products[j].quantity -= 1;
                showProductsInStore();
                showProductsInAdmin();
                
                let cartItem = document.createElement("p");
                cart.appendChild(cartItem);
                cartItem.textContent = `Name:${products[j].name} Price ${products[j].price}`;
                
                total += Number(products[j].price);
                updateTotalPrice();

            } 

            else {
                empty.textContent = "";
                let emptyP = document.createElement("p");
                emptyP.textContent = "Out of Stock";
                empty.appendChild(emptyP);
            }
            quantityProductP.textContent = `Quantity:${products[j].quantity}`;
    
        };
    }
};


let cart = document.querySelector(".cart");
let priceAllProduct = document.querySelector(".all-price");
cashier.appendChild(cart);

let store = document.querySelector(".store");
let tableBody = document.querySelector(".table-store");

function showProductsInStore() {
    tableBody.textContent = "";
    for (let f = 0; f < products.length; f++) {
        let tr = document.createElement("tr");
        tableBody.appendChild(tr);
        
        let tdProductName = document.createElement("td");
        let tdProductQuantity = document.createElement("td");
        let tdProductPrice = document.createElement("td");

        tdProductName.textContent = products[f].name;
        tdProductQuantity.textContent = products[f].quantity;
        tdProductPrice.textContent = products[f].price;

        tr.appendChild(tdProductName);
        tr.appendChild(tdProductQuantity);
        tr.appendChild(tdProductPrice);
    }
}

storeBtn.onclick = function () {
    if(isLoggedIn && currentCode === "2222"){
        admin.style.display ="none";
        cashier.style.display ="none";
        store.style.display ="block";
    }
    
    else {
        alert("عذراً، هذا الرمز لا يمتلك صلاحية الدخول لصفحة الإدارة!");
    }


    showProductsInStore();
};

function updateTotalPrice() {
    let finalPrice = total - Number(inputDiscount.value);
    
    priceAllProduct.textContent = `Total after Discount: ${finalPrice}`;
    totalMoney.value = finalPrice;
};
inputDiscount.oninput = updateTotalPrice;
