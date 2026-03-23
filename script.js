
function animarCursor(){

    
    const cursor = document.querySelector('.cursor');
    const cursorR = document.querySelector('.cursorRing');
    const links = document.querySelectorAll('.linha, button, a');
    console.log(links)

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;

    if (cursor && cursorR) {
    
    
        document.documentElement.addEventListener('mousemove', (event) => {

            mx = event.clientX;
            my = event.clientY;
            
            cursor.style.left = mx -5 + 'px'
            cursor.style.top = my -5 + 'px'
            
        });
            function animRing() {
                rx += ( mx - rx ) * 0.25;
                ry += ( my - ry ) * 0.25;
                
                cursorR.style.left = rx - 18 + 'px';
                cursorR.style.top = ry - 18 + 'px';
                requestAnimationFrame(animRing);
            };
            animRing();
    };


    links.forEach((link) => {

        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2.5)';
            cursorR.style.transform = 'scale(1.5)';
            cursorR.style.opacity = '1'
        });
    });  

    links.forEach((link) => {
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorR.style.transform = 'scale(1)';
            cursorR.style.opacity = '0.5'
        })
    })
};

animarCursor();



function AnimationGsap(){

    gsap.registerPlugin(ScrollTrigger);
    
    const path = document.querySelector('.line path');
    const length = path.getTotalLength();
    const circles = gsap.utils.toArray('.elipse path ');
    console.log(circles)
    gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: -length,
    });
    gsap.set(circles, { autoAlpha: 0, scale: 0.85, transformOrigin: 'center center' });

    const tl = gsap.timeline({ delay: 0.4 });

    tl.to(path, {
        strokeDashoffset: 0,
        duration: 3.5,
        ease: 'power2.inOut',
    })
    .to(circles, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out',
        stagger: { each: 0.08, from: 'random' }
    }, '-=1.5');

    
    gsap.utils.toArray('#stats .grid-item').forEach((card, i) => {
        gsap.fromTo(card,
            { y: 80, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                delay: i * 0.15,
                clearProps: 'all', 
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
};

AnimationGsap();


function progress(){

    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
        }
    });
}, { threshold: 0.1})
reveals.forEach(el => obs.observe(el))
};
progress();


function scrollProgress() {

    const progressBar = document.querySelector('#progress');
    
    window.addEventListener('scroll', () => {
        const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
        progressBar.style.width = pct + '%';
    });
};

scrollProgress();


function scrollSuave() {

    
    const nav = document.querySelectorAll('.nav-js a[href^="#"]');
    console.log(nav);
    
    
    function slowScroll (event) {
        event.preventDefault();
        const href = event.currentTarget.getAttribute('href');
        const section = document.querySelector(href);
        const topo = section.offsetTop;
        
        window.scrollTo({
        behavior: 'smooth',
        top: topo
    });
};

nav.forEach((links) => {
    links.addEventListener('click', slowScroll);
});
};

scrollSuave();