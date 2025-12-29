function buyProduct(name, link){
 localStorage.setItem("product", name);
 localStorage.setItem("link", link);
 window.location.href="payment.html";
}