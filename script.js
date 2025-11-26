
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


function videoconanimation(){
    let videocon = document.querySelector('#video-container')
let playbtn = document.querySelector('#play')
 videocon.addEventListener('mouseenter',function(){
    gsap.to(playbtn,{
        scale:1,
        opacity:1
    })
     
 })
 videocon.addEventListener('mouseleave',function(){
    gsap.to(playbtn,{
        scale:0,
        opacity:0
    })
 })
    videocon.addEventListener('mousemove',function(gets){
    gsap.to(playbtn,{
        left:gets.x-90,
        top:gets.y-90
    })
    })
}
videoconanimation();

function h1animation(){
    gsap.from('#page1 h1',{
    y:100,
    opacity:0,
    delay:0.4,
    duration:0.8,
    stagger:0.2,

})
  gsap.from('#page1 #video-container',{
    y:100,
    opacity:0,
    delay:1.5,
    duration:0.5,
    

})
}
h1animation();

function cursor (){
    document.addEventListener('mousemove',function(dets){
    gsap.to('#cursor',{
     left:dets.x,
     top:dets.y
    })
})

document.querySelectorAll(".child").forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to("#cursor",{
            transform: "translate(-50%,-50%) scale(1)",
        });
    });
     elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor",{
            transform: "translate(-50%,-50%) scale(0)",
        });
    });
});
}
cursor();