
let count =1;
document.getElementById("radio1").checked=true;


function nextImage(){
    count ++;
    if(count>4){
        count =1;
    }
    document.getElementById("radio"+count).checked=true;
}
setInterval(function(){
    nextImage();
},2000)

let count1 =1;
document.getElementById("radio1").checked=true;


function nextSlide(){
    count1 ++;
    if(count1>4){
        count1 =1;
    }
    document.getElementById("newradio"+count1).checked=true;
}
setInterval(function(){
    nextSlide();
},2000)
document.getElementById("voltar").onclick = function(){
    window.scrollTo({top:0, behavior: 'smooth'});
};





