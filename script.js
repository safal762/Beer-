
let timlin=gsap.timeline();

timlin.from(".home",{
    y:1000,
    duration: 0.9,
      overflow:"hidden",
})

timlin.from(".beer1",{
    y:800,
    duration:1.5,
    scale:2,
})
timlin.from(".centre h1",{
    y:1000,
    duration:1,
})

timlin.from("#caps",{
    y:-600,
    duration:1,
    opacity: 0,
},"once")

timlin.from("#caps1",{
    y:600,
    duration:1,
    opacity: 0,
},"once")
timlin.from("#caps2",{
    x:200,
    duration:1,
    opacity: 0,
},"once")

let tml2=gsap.timeline({
    scrollTrigger: {
        trigger: ".abouts",
        scroller:"body",
        scrub: 2,
        start:"0% 90%",
        end:"0% 20%"
    },
})

tml2.to(".beer1",{
    top:770,
    left:190,
    height:"60%"
})

let tml3=gsap.timeline({
     scrollTrigger: {
        trigger: ".products",
        scroller:"body",
        scrub: 2,
        start:"0% 80%",
        end:"0% 20%"
    },
})

tml3.to(".beer1",{
    top:1525,
    left:625,
    height:"50%"
})
let tml4=gsap.timeline({
      scrollTrigger: {
        trigger: ".products",
        scroller:"body",
        scrub: 2,
        start:"0% 80%",
        end:"0% 20%"
    },
})
tml4.from("#cansbber",{
    x:-500
},"ones1")

tml4.from("#cansbeer",{
    x:500
},"ones1")


let tml5=gsap.timeline({
      scrollTrigger: {
        trigger: ".contacts",
        scroller:"body",
        scrub: 2,
        markers: true,
        start:"0% 80%",
        end:"0% 20%"
    },
})

tml5.to(".beer1",{
    top:2100,
    left:1000,
    height:"80%"
},"once2")

tml5.to("#cansbber",{
    top:800,
    left:720,
    height:"100%",
    rotation:-20,
},"once2")

tml5.to("#cansbeer",{
    top:800,
    left:250,
    height:"100%",
    rotation:20,
},"once2")

