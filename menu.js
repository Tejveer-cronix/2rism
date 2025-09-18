const nav=document.querySelector('.menu-bar');
const hammer=document.querySelector('.fa-bars');

hammer.addEventListener('click',()=>
    (
        nav.classList.toggle('active')
    ))