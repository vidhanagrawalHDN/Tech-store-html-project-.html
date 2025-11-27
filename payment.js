document.addEventListener("DOMContentLoaded",function(){
    const amountElement=document.getElementById("order-amount");
    const storedTotal=localStorage.getItem("cartTotal");
    if(!storedTotal||Number(storedTotal)<=0){
        alert("Your cart is empty. Please add items before paying.");
        window.location.href="project.html";
        return;
    }
    amountElement.textContent="Total: ₹"+storedTotal;
    const form=document.getElementById("payment-form");
    form.addEventListener("submit",function(e){
        e.preventDefault();
        const fullName=document.getElementById("full-name").value.trim();
        const email=document.getElementById("email").value.trim();
        const address=document.getElementById("address").value.trim();
        const cardNumber=document.getElementById("card-number").value.trim();
        const expiry=document.getElementById("expiry").value.trim();
        const cvv=document.getElementById("cvv").value.trim();
        if(!fullName||!email||!address||!cardNumber||!expiry||!cvv){
            alert("Please fill all the fields.");
            return;
        }
        localStorage.setItem("customerName",fullName);
        localStorage.setItem("paidAmount",storedTotal);
        window.location.href="payment-success.html";
    });
});
