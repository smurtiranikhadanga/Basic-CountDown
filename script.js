const count = document.getElementById("count");
const btn = document.getElementById("startBtn");

let number =10;
let id = null;

btn.addEventListener("click", function (){
    if(id !== null) return;

    number = 10;
    // What should happen every second? 
    // -> number should decrease after evry second
    id = setInterval(function(){
        setTimeout(function(){
            count.innerHTML = number;
            number--;
            // When should it stop?
            //  when value becomes 0
            if(number< 0){
                count.innerHTML = "Done!";
                clearInterval(id);  //this stops the interval
                id = null // to stop execution completely
            }
        },500);
    }, 1000); 
}); //Everything should start after clicking the button





