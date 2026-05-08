var items=Array.from(document.querySelectorAll('.item img'));
var lightBoxContainer=document.getElementById('boxContainer');
var lightBoxInner=document.getElementById('boxInner');
var next=document.getElementById('next');
var prev=document.getElementById('prev');
var closee=document.getElementById('close');



var CuurentIndex;


for(var i=0;i<items.length;i++){
    items[i].addEventListener('click' ,function(e){
        lightBoxContainer.style.display='flex';
        var imgSrs=e.target.getAttribute('src');
        lightBoxInner.style.backgroundImage =`url(${imgSrs})`;
        CuurentIndex=items.indexOf(e.target);

    })
}
function RightSlider(){
    CuurentIndex++;
    if(CuurentIndex==items.length){
        CuurentIndex=0
    }
   var imgSrc= items[CuurentIndex].getAttribute('src');
   lightBoxInner.style.backgroundImage =`url(${imgSrc})`;


}
function LeftSlider(){
    CuurentIndex--;
    if(CuurentIndex==-1){
        CuurentIndex=items.length-1;
    }
   var imgSrc= items[CuurentIndex].getAttribute('src');
   lightBoxInner.style.backgroundImage =`url(${imgSrc})`;


}
function Closelist(){
    lightBoxContainer.style.display='none'
}
document.addEventListener('keyup' ,function(e){
    if(e.code=='Escape'){
        Closelist();
    }
    if(e.code=='ArrowRight'){
        RightSlider();
    }
    if(e.code=='ArrowLeft'){
        LeftSlider();
    }
})
next.addEventListener('click' , RightSlider);
prev.addEventListener('click',LeftSlider);
closee.addEventListener('click',Closelist);
lightBoxContainer.addEventListener('click',Closelist);
lightBoxInner.addEventListener('click',function(e){
    e.stopPropagation();
})

