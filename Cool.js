const currentStack 

function click1(num){
    if (num === "-" ){
        currentStack += -
    }
    else if (num === "+" ){
        currentStack += +
    }
    else if (num === "/" ){
        currentStack += /
    }
    else if (num === "*"){
        currentStack += *
    }
    else{
        currentStack += num;
    }
function click2(){
    currentStack = 0
}

const button1 = document.getElementById("btn1");
const button2 = document.getElementById("btn2");
const button3 = document.getElementById("btn3");
const button4 = document.getElementById("btn4");
const button5 = document.getElementById("btn5");
const button6 = document.getElementById("btn6");
const button7 = document.getElementById("btn7");
const button8 = document.getElementById("btn8");
const button9 = document.getElementById("btn9");
const button0 = document.getElementById("btn0");
const buttonPlus = document.getElementById("btnPlus");
const buttonMinus = document.getElementById("btnMinus");
const buttonMultiply = document.getElementById("btnMultiply");
const buttonDivide = document.getElementById("btnDivide");
const buttonEqual = document.getElementById("btnEquals");
const buttonC = document.getElementById("btnClear");

button1.addEventListener("click", () => {click1(1)});
button2.addEventListener("click", () => {click1(2)});
button3.addEventListener("click", () => {click1(3)});
button4.addEventListener("click", () => {click1(4)});
button5.addEventListener("click", () => {click1(5)});
button6.addEventListener("click", () => {click1(6)});
button7.addEventListener("click", () => {click1(7)});
button8.addEventListener("click", () => {click1(8)});
button9.addEventListener("click", () => {click1(9)});
button0.addEventListener("click", () => {click1(0)});
buttonPlus.addEventListener("click", () => {click1("+")});
buttonMinus.addEventListener("click", () => {click1("-")});
buttonMultiply.addEventListener("click", () => {click1("*")});
buttonDivide.addEventListener("click", () => {click1("/")});
buttonEqual.addEventListener()
buttonC.addEventListener("click", click2);