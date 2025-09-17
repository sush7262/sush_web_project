//start signup coding
var sign_frm = document.getElementById("signup_frm")
sign_frm.onsubmit=function()
{
var name=window.btoa(document.getElementById("name").value);
var phone=window.btoa(document.getElementById("phone").value);
var email=window.btoa(document.getElementById("email").value);
var pass=window.btoa(document.getElementById("password").value);

var user_object_data={username:name,phone:phone,email:email,password:pass}

var user_text_data = JSON.stringify(user_object_data)

if(name !="" && phone !="" && email !="" && pass !="")
{
    localStorage.setItem(email,user_text_data) // email use as key jis se sab logo ki key alag alag ban jaye
    var sign_btn=document.getElementById("signup_btn")
    sign_btn.style.background="#14b129"
    sign_btn.innerHTML = "<i class='fas fa-check-circle'></i> Sign up successful !"
    setTimeout(function(){
         sign_btn.style.background="linear-gradient(to right, #E100FF, #7F00FF)"
         sign_btn.innerHTML="Sign up";
         sign_frm.reset();
    },3000) // sign up click karne ke baad 3 sec kr baad ye function call


   
}

return false // submit ke bad page reloade nhi hoga, aur return false sabse last likhna hamesha, kyu iskebad wala code kam nhi karta.
}
//end sigunup coding
// start email validation
var email_input= document.getElementById("email"); 
email_input.onchange = function(){
    var email=window.btoa(document.getElementById("email").value);
     var warning = document.getElementById("email_notice")
    if(localStorage.getItem(email) != null ) // agar wo email local storage me aready exist hai to wo email return hota hai , and agar nhi store to null return .
    {
        warning.style.display="block";
        email_input.style.borderBottomColor ="red";
         var sign_btn=document.getElementById("signup_btn")
         sign_btn.disabled = true
         sign_btn.style.background = "#ccc"

         email_input.onclick=function()
         {
            email_input.value=""
            email_input.style.borderBottomColor ="#ccc";
             warning.style.display="none";
             sign_btn.disabled = false
             sign_btn.style.background="linear-gradient(to right, #E100FF, #7F00FF)"

         }
    }

}
 
// end of email validation
// strt login in coding
var login_form = document.getElementById("login_frm");
login_form.onsubmit = function()
{
    var email = document.getElementById("login_email");
    var password = document.getElementById("login_password");
    var email_login_war = document.getElementById("email_login_war")
    var password_login_war = document.getElementById("password_login_war")
    if(localStorage.getItem(window.btoa(email.value)) == null)
    {
       email_login_war.style.display="block"
       email.style.borderColor="red"
       email.onclick = function()
      {
        email.value="";
        email_login_war.style.display="none"
       email.style.borderColor="#ccc"

      }
    }
    else{
        var txt_data = localStorage.getItem(window.btoa(email.value))
        var obj_data =JSON.parse(txt_data)//text data ko object file me convert
        var correct_email=(obj_data.email); // object file se email property ka data varible me store
        var correct_password =(obj_data.password);
        if(window.btoa(email.value) == correct_email)
        {
            if(window.btoa(password.value) == correct_password)
            {
                sessionStorage.setItem("user",btoa(email.value)) // session storage me user ko store kar diya
                window.location.replace("../profile%20page/profile.htm");// login hone ke baad profile page pr redirect
            }
            else
                {
       password_login_war.style.display="block"
       password.style.borderColor="red"
      password.onclick = function()
      {
        password.value="";
        password_login_war.style.display="none"
       password.style.borderColor="#ccc"

      }
    }
            
        }
    }
    return false;
}



// end of login coding