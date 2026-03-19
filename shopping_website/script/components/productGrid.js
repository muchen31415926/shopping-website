import { addToCart } from "../../data/cart.js";
import { renderHeader } from "./header.js";

export function renderProductGrid(products) {
    let html = "";
    products.forEach( product => {
        html +=`
            <div class="product-block">
                <a href="product.html#${product.id}">
                    <div class="product-image-row">
                        <img class="product-image" src="${product.img}">
                        <p class="product-discount">${product.discount ? product.discount+"折" : ""}</p>
                    </div>
                    <div class="product-information">
                        <div class="product-text">
                            <p class="product-name">${product.name}</p>
                            <div class="add-success hidden-element js-add-success-${product.id}">
                                <img class="check-icon" src="images/icons/check.png">
                                <p class="add-success-p">加入購物車</p>
                            </div>
                            <div class="product-price-row">
                                <div class="product-price">
                                    <p class="discount-price">$${product.discountPrice}</p>
                                    <p class="origin-price">${product.oringinPrice ? product.oringinPrice+"$" : ""}</p>
                                </div>
                                <img 
                                    data-product-id=${product.id} 
                                    class="add-to-cart" 
                                    src="images/icons/cart.png">
                            </div>
                        </div>
                    </div>
                </a>
            </div>
            `
    }
    );
    
    function showAddSuccess(productId) {
        const successElement = document.querySelector(`.js-add-success-${productId}`);
        if (successElement.classList.contains("hidden-element")) {
            successElement.classList.remove("hidden-element");
            successElement.classList.add("visible-element");
    
            setTimeout(() => {
                successElement.classList.remove("visible-element");
                successElement.classList.add("hidden-element");
            }, 1000);
        }
    }
    
    
    document.querySelector(".product-grid").innerHTML = html;
    document.querySelectorAll(".add-to-cart").forEach((button) => {
        button.addEventListener("click", event => {
            event.preventDefault();
    
            const productId = button.dataset.productId;
            
            addToCart(productId);
            renderHeader();
            showAddSuccess(productId);
        });
    });
}