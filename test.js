/* =========================================
   MENU LATERAL
========================================= */

constopenMenu =
document.getElementById("openMenu");

constcloseMenu =
document.getElementById("closeMenu");

constgelartiMenu =
document.getElementById("gelartiMenu");


if(openMenu && closeMenu){

    openMenu.addEventListener("click", () => {

        gelartiMenu.classList.add("active");

    });

    closeMenu.addEventListener("click", () => {

        gelartiMenu.classList.remove("active");

    });

}




const openCart =
document.getElementById("openCart");

const closeCart =
document.getElementById("closeCart");

const gelartiCart =
document.getElementById("gelartiCart");


if(openCart && closeCart){

    openCart.addEventListener("click", () => {

        gelartiCart.classList.add("active");

    });

    closeCart.addEventListener("click", () => {

        gelartiCart.classList.remove("active");

    });

}



/* =========================================
   VARIABLES
========================================= */

const addButtons =
document.querySelectorAll(".add-menu-cart");

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

const cartCount =
document.getElementById("cartCount");

const checkoutBtn =
document.querySelector(".checkout-btn");


let total = 0;
let count = 0;


/* =========================================
   AGREGAR PRODUCTOS
========================================= */

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card =
        button.closest(".menu-card");


        /* NOMBRE */

      constproductName =
button.dataset.product ||
card.querySelector("h3").textContent;

        /* PRECIO */

        letproductPrice = 0;

        constsizeSelect =
        card.querySelector(".size-option");


        if(sizeSelect){

            productPrice =
            parseInt(sizeSelect.value);

        }

        else{

            consttextPrice =
            card.querySelector(".base-price")
            .textContent
            .replace("Desde $","");

            productPrice =
            parseInt(textPrice);

        }


        /* EXTRAS */

        const extras =
        card.querySelectorAll(
        ".extras input:checked"
        );

        extras.forEach(extra => {

            productPrice +=
            parseInt(extra.value);

        });


        /* ELIMINAR TEXTO VACIO */

        const emptyCart =
        document.querySelector(".empty-cart");

        if(emptyCart){

            emptyCart.remove();

        }


        /* CREAR PRODUCTO */

        const productDiv =
        document.createElement("div");

        productDiv.classList.add("cart-product");


        productDiv.innerHTML = `

            <div class="cart-product-info">

                <h4>${productName}</h4>

                <p class="cart-price">
                    $${productPrice}
                </p>

            </div>


            <div class="cart-controls">

                <button class="minus-btn">
                    -
                </button>

                <span class="quantity">
                    1
                </span>

                <button class="plus-btn">
                    +
                </button>

                <button class="remove-btn">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;


        cartItems.appendChild(productDiv);


        /* TOTAL */

        total += productPrice;

        cartTotal.textContent =
        `$${total}`;


        /* CONTADOR */

        count++;

        cartCount.textContent =
        count;


        /* BOTONES */

        const plusBtn =
        productDiv.querySelector(".plus-btn");

        const minusBtn =
        productDiv.querySelector(".minus-btn");

        const removeBtn =
        productDiv.querySelector(".remove-btn");

        const quantitySpan =
        productDiv.querySelector(".quantity");


        let quantity = 1;


        /* SUMAR */

        plusBtn.addEventListener("click", () => {

            quantity++;

            quantitySpan.textContent =
            quantity;

            total += productPrice;

            cartTotal.textContent =
            `$${total}`;

        });


        /* RESTAR */

        minusBtn.addEventListener("click", () => {

            if(quantity > 1){

                quantity--;

                quantitySpan.textContent =
                quantity;

                total -= productPrice;

                cartTotal.textContent =
                `$${total}`;

            }

        });


        /* ELIMINAR */

        removeBtn.addEventListener("click", () => {

            total -=
            productPrice * quantity;

            cartTotal.textContent =
            `$${total}`;

            count--;

            if(count < 0){

                count = 0;

            }

            cartCount.textContent =
            count;

            productDiv.remove();


            if(cartItems.children.length === 0){

                cartItems.innerHTML = `

                    <p class="empty-cart">
                        Tu carrito está vacío
                    </p>

                `;
            }

        });

    });

});



/* =========================================
   COMPRAR
========================================= */

if(checkoutBtn){

    checkoutBtn.addEventListener("click", () => {

        if(total <= 0){

            alert(
            "Tu carrito está vacíoooo"
            );

            return;

        }


        alert(
        "¡Pedido realizado con éxito! \n\nTotal: $" + total
        );


        cartItems.innerHTML = `

            <p class="empty-cart">
                Tu carrito está vacío
            </p>

        `;

        total = 0;
        count = 0;

        cartTotal.textContent = "$0";

        cartCount.textContent = "0";

    });

}