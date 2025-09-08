let box = document.querySelectorAll('.box')

box.forEach(function(value){

    value.addEventListener('mouseenter',()=>{
        // value.style.backgroundColor = 'red';
         value.childNodes[3].style.opacity  = 1;
    })
    value.addEventListener('mouseleave',()=>{
        // value.style.backgroundColor = 'transparent'; 
        value.childNodes[3].style.opacity  = 0;
        
    })
    value.addEventListener('mousemove',(dets)=>{
           value.childNodes[3].style.top = dets.y - 75 + 'px';
           value.childNodes[3].style.left = dets.x + 'px';

    })
    

})