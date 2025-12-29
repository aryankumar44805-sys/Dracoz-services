function approveAll(){
 let orders = JSON.parse(localStorage.getItem("orders")) || [];
 orders.forEach(o=>o.status="APPROVED");
 localStorage.setItem("orders",JSON.stringify(orders));
 alert("All orders approved");
}