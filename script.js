let ImgBox=document.getElementById("ImgBox");
let FullImg=document.getElementById("FullImg");

function OpenFullImg(pic){
    ImgBox.style.display="flex";
    FullImg.src= pic;
}
function CloseFullImg(){
    ImgBox.style.display="none";
}