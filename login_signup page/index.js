var login_lnk = document.getElementById("login_link");
var signup_lnk = document.getElementById("signup_link");
var signup_box = document.getElementById("signup")
var login_box = document.getElementById("login")
login_lnk.onclick=function()
{
    signup_box.style.display="none"
    login_box.style.display="block"
}
signup_lnk.onclick=function()
{
    login_box.style.display="none"
    signup_box.style.display="block"
}