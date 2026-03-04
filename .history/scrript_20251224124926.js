
let random =  Math.floor(Math.random()*21) 
let bodyy = document.querySelector("body")
let num = document.querySelector('.number')
let again = document.querySelector(".again")
let score = 20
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
        document.querySelector(".score").textContent = score
    }
    else{
        message.textContent = "too low"
        score--
        document.querySelector(".score").textContent = score
    }
}
 
//  function reset(){

//      document.querySelector('.number').textContent = "?"
//      document.querySelector(".score").textContent = 20
//      document.querySelector(".message").textContent 
//      document.querySelector("body").style.backgroundColor = "black"
//      Number(document.querySelector(".guess").value) = ""
    
// }