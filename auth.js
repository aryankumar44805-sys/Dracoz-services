function login(){
 let e = email.value;
 let p = password.value;

 if(e==="admin@draco.com" && p==="draco@123"){
  window.location.href="admin.html";
 }else{
  localStorage.setItem("user", e);
  window.location.href="index.html";
 }
}