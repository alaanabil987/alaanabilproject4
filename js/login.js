let  username =document.querySelector("#username")
let  password =document.querySelector("#password")
let log_in =document.querySelector("#login")

let getUser = localStorage.getItem("username")
let getPassword = localStorage.getItem("password")

log_in.addEventListener("click",function(e)
{e.preventDefault()
if( username.value===""||password.value==="")
{alert("fill data")}
else {if((getUser && getUser.trim() === username.value && getPassword && getPassword.trim() === password.value ))
   {setTimeout(() => {window.location="mainpage.html"
   }, 1500)}

else {alert("wrong password or username")

}}
})