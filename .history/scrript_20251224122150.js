
let random =  Math.floor(Math.random()*21) 
let bodyy = document.querySelector("body")
let num = document.querySelector('.number')
let score = document.querySelector(".score")

let message = document.querySelector(".message")
function check(){
    let input =Number(document.querySelector(".guess").value) 
    if(input === random){
        message.textContent = "well done"
        bodyy.style.backgroundColor = "green"
        num.textContent = random
        
    }else if(input>random){
        message.textContent = "too high"
        score--
        score.innerText = "score"
    }
    else{
        message.textContent = "too low"
                score--
        score.innerText = "score"
    }
}