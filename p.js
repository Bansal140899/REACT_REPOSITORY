var h1 = document.querySelectorAll("#page2 h1");
h1.forEach(function(elem){
    var clutter="";
    var h1txt = elem.textContent
    var spltext = h1txt.split("");
    spltext.forEach(function(e){
      clutter+=`<span>${e}</span>`;
    })
    elem.innerHTML = clutter
})


// var splitedText = h1.split("");
// var clutter = ""

// splitedText.forEach(function(elem){
//     clutter+=`<span>${elem}</span>`;
// })




gsap.to("#page2 h1 span" ,{
    color:"#E3E3C4",
    stagger:1,
    
    scrollTrigger:{

        trigger:"#page2 h1",
        scroller:"body" ,
        duration:10,
        delay:6,
        markers:true,
        start:"top-50%",
        end:"top 10%",
        scrub:1
    }
})