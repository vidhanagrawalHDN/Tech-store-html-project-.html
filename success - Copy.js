document.addEventListener("DOMContentLoaded",function(){
    const nameEl=document.getElementById("customer-name");
    const amountEl=document.getElementById("paid-amount");
    const orderIdEl=document.getElementById("order-id");
    const customerName=localStorage.getItem("customerName")||"Customer";
    const paidAmount=localStorage.getItem("paidAmount")||"0";
    nameEl.textContent=customerName;
    amountEl.textContent="₹"+paidAmount;
    const orderId="TS"+Date.now().toString().slice(-6);
    orderIdEl.textContent=orderId;
    document.getElementById("home-btn").addEventListener("click",function(){
        window.location.href="project.html";
    });
    document.getElementById("shop-btn").addEventListener("click",function(){
        window.location.href="project.html";
    });
    localStorage.removeItem("cartTotal");
    localStorage.removeItem("paidAmount");
});
