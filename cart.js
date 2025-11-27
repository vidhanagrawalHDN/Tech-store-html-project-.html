function getCartItems(){
    try{return JSON.parse(localStorage.getItem("cartItems"))||[];}
    catch(e){return [];}
}
function saveCartItems(items){
    localStorage.setItem("cartItems",JSON.stringify(items));
    renderCart(items);
}
function calculateTotalsCart(items){
    let total=0,count=0;
    items.forEach(it=>{total+=it.price*it.qty;count+=it.qty;});
    return{total,count};
}
function renderCart(items){
    const list=document.getElementById("cart-items");
    const totalEl=document.getElementById("cart-total");
    const itemsEl=document.getElementById("summary-items");
    const btn=document.getElementById("checkout-cart-btn");
    list.innerHTML="";
    if(!items.length){
        const empty=document.createElement("div");
        empty.className="empty-cart-box";
        empty.textContent="Your cart is empty. Go back and add some awesome gadgets!";
        list.appendChild(empty);
        totalEl.textContent="₹0";
        itemsEl.textContent="0";
        btn.disabled=true;
        localStorage.setItem("cartTotal","0");
        return;
    }
    btn.disabled=false;
    items.forEach(item=>{
        const row=document.createElement("div");
        row.className="cart-item";row.dataset.id=item.id;
        const info=document.createElement("div");
        const title=document.createElement("h3");title.textContent=item.name;
        const price=document.createElement("p");price.className="price";price.textContent="Price: ₹"+item.price;
        info.appendChild(title);info.appendChild(price);
        const qtyControls=document.createElement("div");
        qtyControls.className="qty-controls";
        const dec=document.createElement("button");
        dec.className="qty-btn";dec.textContent="–";dec.dataset.action="dec";dec.dataset.id=item.id;
        const qty=document.createElement("span");
        qty.className="qty";qty.textContent=item.qty;
        const inc=document.createElement("button");
        inc.className="qty-btn";inc.textContent="+";inc.dataset.action="inc";inc.dataset.id=item.id;
        qtyControls.appendChild(dec);qtyControls.appendChild(qty);qtyControls.appendChild(inc);
        const line=document.createElement("div");
        line.className="line-total";line.textContent="₹"+(item.price*item.qty);
        const rm=document.createElement("button");
        rm.className="remove-btn";rm.textContent="Remove";rm.dataset.action="remove";rm.dataset.id=item.id;
        row.appendChild(info);row.appendChild(qtyControls);row.appendChild(line);row.appendChild(rm);
        list.appendChild(row);
    });
    const {total,count}=calculateTotalsCart(items);
    totalEl.textContent="₹"+total;
    itemsEl.textContent=String(count);
    localStorage.setItem("cartTotal",String(total));
}
document.addEventListener("DOMContentLoaded",function(){
    const list=document.getElementById("cart-items");
    const btn=document.getElementById("checkout-cart-btn");
    let items=getCartItems();
    renderCart(items);
    list.addEventListener("click",e=>{
        const action=e.target.dataset.action;
        const id=e.target.dataset.id;
        if(!action||!id)return;
        items=getCartItems();
        const idx=items.findIndex(i=>i.id===id);
        if(idx===-1)return;
        if(action==="inc")items[idx].qty+=1;
        else if(action==="dec"){
            items[idx].qty-=1;
            if(items[idx].qty<=0)items.splice(idx,1);
        }else if(action==="remove"){
            items.splice(idx,1);
        }
        saveCartItems(items);
    });
    btn.addEventListener("click",()=>{
        items=getCartItems();
        if(!items.length){alert("Your cart is empty.");return;}
        const {total}=calculateTotalsCart(items);
        localStorage.setItem("cartTotal",String(total));
        window.location.href="payment.html";
    });
});
