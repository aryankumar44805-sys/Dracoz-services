function submitPayment(){
 let orders = JSON.parse(localStorage.getItem("orders")) || [];
 orders.push({
  product: localStorage.getItem("product"),
  link: localStorage.getItem("link"),
  status: "PENDING"
 });
 localStorage.setItem("orders", JSON.stringify(orders));
 alert("Payment submitted. Wait for approval.");
}

let list = document.getElementById("orderList");
if(list){
 let orders = JSON.parse(localStorage.getItem("orders")) || [];
 orders.forEach(o=>{
  let d=document.createElement("div");
  d.className="card";
  d.innerHTML=`<h3>${o.product}</h3><p>Status: ${o.status}</p>`;
  list.appendChild(d);
 });
}