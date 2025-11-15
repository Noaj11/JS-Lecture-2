let onBtn = document.querySelector('.onBtn')
let bulb = document.querySelector('.bulb')


function lightOn(){
    bulb.src = "./images/light-on.webp";
}

onBtn.addEventListener("click", lightOn);



let offBtn = document.querySelector('.offBtn')

function lightOff(){
    bulb.src = "./images/light-off.webp";
}

offBtn.addEventListener('click', lightOff)