let hamburger_icon = document.getElementById("hamburger-icon")
let boxTransformed = document.getElementById("boxTransformed")

hamburger_icon.addEventListener("click",()=>{
    boxTransformed.classList.toggle("transform")
})