
window.onload=function(){
    if(sessionStorage.getItem("user")==null){
        window.location.replace("../../login_signup%20page/index.htm")
    }
    else{
         var user_email=sessionStorage.getItem("user");
        //add new contact box coding
var add_contact = document.getElementById("new_contact");
add_contact.onclick = function() {
    var bg = document.getElementById("contactbg");
    bg.style.display="block";
    
}
    // upload profile pic
    var user_email=sessionStorage.getItem("user");
    var imgurl =localStorage.getItem(user_email+"image");
    var profile_pic = document.getElementById("profile_pic");
    profile_pic.style.backgroundImage="url("+imgurl+")";
    profile_pic.style.backgroundSize="cover"

    //close codding
    var close = document.getElementById("close");
    close.onclick = function() {
        var bg = document.getElementById("contactbg");
        bg.style.display="none";
    }
    //add button coding and store to local storage
    var add = document.getElementById("add");
    add.onclick = function() {
        var contact_name = document.getElementById("c_name");
       var contact_phone = document.getElementById("c_phone");
       if(contact_name.value!="" &&contact_phone.value!="")
       {
            var new_contact = {name:contact_name.value,number:contact_phone.value}
            var json_text = JSON.stringify(new_contact)
            localStorage.setItem(user_email+"contact"+contact_name.value,json_text);
       }
       else{
            alert("please enter name and number")
            return false
       }
    }
    function all_contact()
    {
         var contact_name = document.getElementById("c_name");
        var i;
        for(i=0;i<localStorage.length;i++)
        {
            var all_key = localStorage.key(i);
            if(all_key.match(user_email+"contact"))
            {
                var json_txt=localStorage.getItem(all_key);
                var obj = JSON.parse(json_txt);
                

                var contact_box = document.createElement("DIV")
                contact_box.setAttribute("id","contact")
                var name_p = document.createElement("P")
                name_p.setAttribute("class","contact_name")
                var name_i = document.createElement("I")
                name_i.setAttribute("class","fas fa-user")
                var tools = document.createElement("DIV")
                tools.setAttribute("id","tool")
                var edit_i = document.createElement("I")
                edit_i.setAttribute("class","fas fa-edit edit")  // 2 class set kiya
                 var del_i = document.createElement("I")
                 del_i.setAttribute("class","fas fa-trash del")  // 2 class set kiya
                 var line = document.createElement("HR")
                 line.setAttribute("color","purple")
                line.setAttribute("width","75%")
                line.setAttribute("size","1")
                 var number_p = document.createElement("p")
                 var number_i = document.createElement("I")
                 number_i.setAttribute("class","fas fa-mobile-alt")

                 name_p.appendChild(name_i);
                 name_p.innerHTML += " "+ obj.name;
                 
                 tools.appendChild(edit_i)
                 tools.appendChild(del_i)

                 number_p.appendChild(number_i)
                 number_p.innerHTML += " "+ obj.number;

                 contact_box.appendChild(name_p)
                 contact_box.appendChild(tools)
                  contact_box.appendChild(line)
                   contact_box.appendChild(number_p)

                   var all_contact = document.getElementById("allcontact")
                   all_contact.appendChild(contact_box)
            }

        }
    }
    all_contact();

// delete coding
     function del()
     {
        var del = document.getElementsByClassName("del");
    var i 
    for(i=0;i<del.length;i++)
    {
        del[i].onclick=function ()
        {
            var parent = this.parentElement.parentElement;
            var p_element=parent.getElementsByClassName("contact_name")[0]
            var username = p_element.innerHTML.replace('<i class="fas fa-user"></i>','')
            localStorage.removeItem(user_email+"contact"+username.trim())

            parent.className = "animate__animated animate__bounceOut";
            setTimeout(function(){
                parent.remove()
            },1000);
           
        }
    }
     }
     del();


     //edit coding
     function edit()
     {
        var edit_icon = document.getElementsByClassName("edit");
        let i 
        for(i=0;i<edit_icon.length;i++)
        {
            edit_icon[i].onclick=function()
            {
               var parent = this.parentElement.parentElement
               var para =parent.getElementsByTagName("P")
               var username = para[0].innerHTML.replace('<i class="fas fa-user"></i>',"").trim()
               var number = para[1].innerHTML.replace('<i class="fas fa-mobile-alt"></i>',"").trim()
               var contact_bg = document.getElementById("contactbg")
               document.getElementById("c_name").value=username;
               document.getElementById("c_phone").value=number;
               document.getElementById("add").innerHTML="Update"
               var close = document.getElementById("close")
               close.style.display="none"
               document.getElementById("c_heading").innerHTML="Edit Your Contact"
               contact_bg.style.display="block"
               localStorage.removeItem(user_email+"contact"+username)
               
            
            
            }
        }
     }
     edit();

    // search coding

    var search = document.getElementById("search");
    search.oninput=function()
    {
        var all_contact_name = document.getElementsByClassName("contact_name");
        var i;
        for(i=0;i<all_contact_name.length;i++)
        {
            if(all_contact_name[i].innerHTML.toUpperCase().match(search.value.toUpperCase()))
            {
                all_contact_name[i].parentElement.style.display="block"
            }
            else{
                all_contact_name[i].parentElement.style.display="none"
            }
        }
    }
   
}
}