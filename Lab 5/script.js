function cal() {
    let unitPrice = document.getElementById("productPrice").value;
    let quantity = document.getElementById("Quantity").value;

    let payableAmount = document.getElementById("PayableAmount");
    let quantityError = document.getElementById("quantityError");

    if (quantity === "") {
        payableAmount.value = "";
        quantityError.innerHTML = "";
        addbutton.style.display="none"
    }
    else if (quantity > 0) {
        let total = unitPrice * quantity;
        payableAmount.value = total;
        quantityError.innerHTML = "";
        addbutton.style.display="block"
    }
    else {
        payableAmount.value = "";
        quantityError.innerHTML = "Quantity must be greater than 0";
        addbutton.style.display="none"

    }
}