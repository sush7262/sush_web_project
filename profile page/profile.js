
    if (sessionStorage.getItem("user") == null)
        {
        window.location.replace("../login_signup%20page/index.htm");
        // ek session id banaya hai jisme user ka email store hoga
        // agar user login nahi hai to login page pr redirect karega
        //login karne ke baad session storage me user ka email store hoga
        // agar session storage me user ka email null hai to login page pr redirect karega
    }
    else{

        // logout button coding
        var logout = document.getElementById("logout"); 
        logout.onclick = function() {
            sessionStorage.clear();
            var logout_text = document.getElementById("logout_text");
            logout_text.innerHTML = "please wait...";
            setTimeout(function() {
                window.location.replace("../login_signup%20page/index.htm");
            }, 2000);
        }
       
        //profile name coding
        var user_email=sessionStorage.getItem("user")
        var json_text=localStorage.getItem(user_email)
        var obj_data = JSON.parse(json_text);
        var profile_name=document.getElementById("profile_name")
        profile_name.innerHTML=atob(obj_data.username)
        document.getElementById("profile_username").innerHTML=atob(obj_data.username)

        // profile picture coding
        var imgurl =localStorage.getItem(user_email+"image");
        var profile_picture = document.getElementById("profile_picture");
        profile_picture.style.backgroundImage = "url("+imgurl+")";
        profile_picture.style.backgroundSize = "cover";
        profile_picture.style.backgroundPosition = "center";


         //profile pic validation
         if(localStorage.getItem(user_email+"image")!=null)
    {
        var page_cover = document.getElementById("container");
        page_cover.style.display="none"
    }

        //profile pic uploade coding
        var profil_upload = document.getElementById("input_file");
        profil_upload.onchange = function() {
            var reader = new FileReader();
            var img = document.getElementById("profile_pic");
            var profile_icon = document.getElementById("profile_icon");
            reader.readAsDataURL(profil_upload.files[0]);
            reader.onload = function() {
                var img_name=reader.result;
                img.style.backgroundImage = "url("+img_name+")";
                img.style.backgroundSize = "cover";
                profile_icon.style.display = "none";
                var next = document.getElementById("next")
                next.style.display="block"
                next.onclick = function()
                {
                    localStorage.setItem(user_email+"image",img_name);
                    var page_cover = document.getElementById("container");
                    page_cover.style.display="none"
                    window.location.reload()
                }
            }
        }
    }