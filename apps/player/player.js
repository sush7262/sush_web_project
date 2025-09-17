var user_email = sessionStorage.getItem("user")
var video = document.getElementById("video_player")
var play_btn = document.getElementById("play_btn")
play_btn.onclick=function()
{
    if(play_btn.className == "fas fa-play-circle")
    {
        video.play();
        play_btn.className = "fas fa-pause-circle";
    }
    else if(play_btn.className == "fas fa-pause-circle")
    {
        video.pause();
         play_btn.className = "fas fa-play-circle";
    }
}

// progress bar coding

video.ontimeupdate = function()
{
    var t_duration = this.duration;
    var c_duration = this.currentTime;
    var p_bar = document.getElementById("progress_bar")
    var v_timing = document.getElementById("v_timing")
        var sec = parseInt(c_duration-parseInt(c_duration/60)*60)
        var sec2 = parseInt(t_duration)-parseInt(t_duration/60)*60
    v_timing.innerHTML= parseInt(c_duration/60)+":"+ sec +" / "+ parseInt(t_duration/60)+":"+ sec2
    var slide_per =(c_duration*100)/t_duration
    p_bar.style.width = slide_per+"%"; 
    
    if(t_duration==c_duration)
    {
        play_btn.className="fas fa-play-circles"
    }
}


// open and close add video box
var open_box_btn=document.getElementById("open_video_box_btn")
open_box_btn.onclick = function(){
    if(open_box_btn.className== "fas fa-plus-circle")
    {
        var add_video_box = document.getElementById("add_video_box")
        add_video_box.style.display="block"
        open_box_btn.className ="fas fa-times-circle"
    }
    else if(open_box_btn.className ="fas fa-times-circle")
    {
          var add_video_box = document.getElementById("add_video_box")
         add_video_box.style.display="none"
         open_box_btn.className= "fas fa-plus-circle"
    }
}

// adding video in local storage

var add_video_btn = document.getElementById("add_video_btn")
add_video_btn.onclick=function(){
    var video_name = document.getElementById("video_name")
    var video_link = document.getElementById("video_link")
    if(video_name.value!="" && video_link.value !="")
    {
        var video = {name:video_name.value,link:video_link.value}
        var video_txt = JSON.stringify(video);
        localStorage.setItem(user_email+"video"+video_name.value,video_txt)
    }
}

// fetch all video from local storage

function load_video()
{
    var i ;
    for(i=0;i<localStorage.length;i++)
    {
        var all_keys=localStorage.key(i)
        if(all_keys.match("video"))
        {
            var v_data = localStorage.getItem(all_keys);
            var video_obj = JSON.parse(v_data);



            var div = document.createElement("DIV")
            div.setAttribute("id","main_video_box")
            var p = document.createElement("P")
            p.setAttribute("id","playlist_video_name")
            p.innerHTML=video_obj.name
            var p_button = document.createElement("BUTTON")
            p_button.setAttribute("id","v_play")
            p_button.setAttribute("type","button")
            p_button.className="v_play_btn"
            p_button.innerHTML="Play"
            p_button.setAttribute("url",video_obj.link)    //apne man se attribute banaya , url ko store karne ke liye , url ki jagha kuch bhi likh do

            var d_button = document.createElement("BUTTON")
            d_button.setAttribute("id","v_del")
            d_button.setAttribute("type","button")
            d_button.innerHTML="Delete"



            div.appendChild(p)
            div.appendChild(p_button)
            div.appendChild(d_button)

            var bottom = document.getElementById("bottom")
            bottom.appendChild(div)
        }
    }
}
load_video()

//onclick video play button coding

function play_video()
{
    var all_v_play_btn = document.getElementsByClassName("v_play_btn");
    var i ;
    for(i=0;i<all_v_play_btn.length;i++)
    {
        all_v_play_btn[i].onclick=function()
        {
            clear()
            var url = this.getAttribute("url")
            var v_src=document.getElementById("video_src")
            v_src.setAttribute("src",url)
            video.load();
            video.play();
            play_btn.className="fas fa-pause-circle"
            this.innerHTML="Playing"

        }
    }
}
play_video();

function clear()
{
    var all_v_play_btn = document.getElementsByClassName("v_play_btn");
    var i;
    for(i=0;i<all_v_play_btn.length;i++)
    {
        all_v_play_btn[i].innerHTML = "play";
    }
}

// next btn coding
function next_btn()
{
    var next_btn=document.getElementById("right_btn")
    next_btn.onclick=function()
    {
        var all_play_btn = document.getElementsByClassName("v_play_btn")
        var i;
        for(i=0;i<all_play_btn.length;i++)
        {
            if(all_play_btn[i].innerHTML == "playing")
            {
                var next_element= all_play_btn[i].parentElement.nextElementSibling
                console.log(next_element)
            }
        }
    }
}
next_btn()