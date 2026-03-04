let rundom =  Math.floor(Math.random()*21) 
let message = document.querySelector(".message")
function check(){
    let input = document.querySelector(".guess").value
    if(input == rundom){
        message.innerText = "well done"
    }else if(input>rundom){

    }
}