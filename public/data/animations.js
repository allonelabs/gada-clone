gsap.registerPlugin(ScrollTrigger);
// Card stagger (1 grids)
document.querySelectorAll(".splide__list").forEach(w=>{
  const els=w.querySelectorAll(".splide__slide");if(els.length<2)return;
  gsap.set(els,{x:-25,opacity:0});
  ScrollTrigger.create({trigger:w,start:"top 80%",once:true,onEnter:()=>{
    els.forEach((el,i)=>{gsap.to(el,{x:0,opacity:1,duration:0.8,delay:i*0.1,ease:"expo.out",clearProps:"transform"})});
  }});
});
// Visibility fix for JS-dependent elements
document.querySelectorAll('[style*="opacity: 0"],[style*="opacity:0"]').forEach(el=>{
  if(el.closest('[class*="modal"],[class*="Modal"]'))return;
  if(el.closest('.swiper-wrapper,.flickity-viewport,.slick-track,.owl-stage,.glide__track,.splide__track,[class*="carousel-inner"]'))return;
  if(el.matches('.swiper-slide,.flickity-cell,.slick-slide,.carousel-item,.owl-item,.glide__slide,.splide__slide'))return;
  el.style.opacity="1";
});
document.querySelectorAll('button,a,[role="button"]').forEach(el=>{
  el.style.pointerEvents="auto";el.style.cursor="pointer";
  const img=el.querySelector("img");if(!img)return;
  el.addEventListener("mouseenter",()=>gsap.to(img,{scale:1.03,filter:"brightness(0.9)",duration:0.75,ease:"expo.out"}));
  el.addEventListener("mouseleave",()=>gsap.to(img,{scale:1,filter:"brightness(1)",duration:0.75,ease:"expo.out"}));
});
