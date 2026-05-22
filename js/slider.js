
const images=['images/hero.png','images/kebab.jpg','images/baklava.jpg'];
let current=0;
const slide=document.getElementById('slide');
function showSlide(index){if(slide){slide.src=images[index];}}
function nextSlide(){current=(current+1)%images.length;showSlide(current);}
function prevSlide(){current=(current-1+images.length)%images.length;showSlide(current);}
if(slide){setInterval(nextSlide,3000);}
