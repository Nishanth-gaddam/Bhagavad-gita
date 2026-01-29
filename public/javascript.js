const progress=document.querySelector("progress");
const song=document.querySelector("song");
const ctricn=document.querySelector("controls");

song.onloadedmetadat=function(){
    progress.max=song.duration;
    progress.value=song.currentTime;
}

function playpause(){
    if(ctricn.classList.contains("fa-pause")){
           song.pause();
           ctricn.classList.remove("fa-pause");
           ctricn.classList.add("fa-play")
    }
    else{
        song.play();
        ctricn.classList.remove("fa-play");
        ctricn.classList.add("fa-pause");
    }
}

ctricn.addEventListener("click",()=>{
    console.log("clicked")
})