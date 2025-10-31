const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: '-10',
        opacity:0,
        duration:1.5,
        ease:Expo.elseInOut
    })
    .to(".bounding-elem",{
        y:0,
        ease:Expo.elseInOut,
        duration:2,
        delay:-1,
        stagger:.2
        
    })
    .from("#hero-footer",{
        y:-10,
        opacity:0,
        duration:1.5,
        delay:-1,
        else:Expo.elseInOut,
    })
}

// jb mouse move chalaye to wo skew na ho 

var timeout;
function circleChaptaKaro() {
    // define default scale value
    var xscale=1;
    var yscale=1;

    var xprevi = 0;
    var yprevi = 0;
    window.addEventListener("mousemove", function(dets){
        clearTimeout(timeout);

        xscale = gsap.utils.clamp(.8,1.2, dets.clientX-xprevi);
        yscale = gsap.utils.clamp(.8,1.2, dets.clientY-yprevi);

        xprevi = dets.clientX;
        yprevi = dets.clientY;

        circleMouseFollower(xscale,yscale);
        timeout= setTimeout(function(){
        this.document.querySelector("#mini-circle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;

        })
    });
}

// circle ke sath rhe uske liye 
function circleMouseFollower(xscale,yscale) {
    window.addEventListener("mousemove", function(dets){
        this.document.querySelector("#mini-circle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;
        console.log(dets.clientX,dets.clientY);
    })
}
circleMouseFollower();

circleChaptaKaro();
firstPageAnim();


// teeno elem ko select kro uske bad mousemove lgao ,jb mouse move ho to ye pta kro ki mouse kaha pr hai,
// jiska mtlb hai ki mouse ki X or Y position pta kro , ab mouse ki X or Y position ke bdle us image ko show kro and us image ko move kro ,
// move krte wkt rotate kro , and jaise jaise mouse tezi se chle waise waise rotation bhi tez ho jaye 

document.querySelectorAll(".elem").forEach(function (elem){
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave" ,function(dets){
           gsap.to(elem.querySelector("img"), {
               opacity: 0,
               ease: Power3,
              duration:0.5,
           });
       });

    elem.addEventListener("mousemove" ,function(dets){
     var diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX-rotate;
        rotate = dets.clientX;
       

        gsap.to(elem.querySelector("img"), {
            opacity: 10,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20,20,diffrot * 0.5),
        });
    });
});