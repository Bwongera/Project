


// const display = document.getElementById("display");

// function appendValue(value){
//     display.value += value;
// }

// function clearDisplay(){
//     display.value = "";
// }

// function deleteLast(){
//     display.value = display.value.slice(0, -1);
// }

// function calculate(){
//     try{
//         display.value = eval(display.value);
//     }catch{
//         display.value = "Error";
//     }
// }





const input = document.getElementById("name");
const button = document.getElementById("btn");
const result = document.getElementById("result");

button.addEventListener("click", function () {

    const name = input.value.trim();

    if (name === "") {
        result.textContent = "Please enter your name.";
        result.style.color = "red";
        return;
    }

    result.style.color = "green";
    result.textContent = `Hello, ${name}!`;

});