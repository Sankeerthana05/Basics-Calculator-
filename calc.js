let calcTable = document.getElementsByClassName("calcTable");
let operation = document.getElementsByClassName("operation");
let result = document.getElementById("result");

let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");

let sum=document.querySelector("#sum");
sum.addEventListener("click",()=>{
    res = Number(num1.value)+ Number(num2.value);
    result.innerHTML=(`<strong> ${res} </strong>`);

});



function diff2(){
    res = Number(num1.value)-Number(num2.value);
    result.innerHTML=(`<strong> ${res} </strong>`);

}

function product2(){
    res = Number(num1.value)*Number(num2.value);
    result.innerHTML=(`<strong> ${res} </strong>`);

}

function divi2(){
    res = Number(num1.value)/Number(num2.value);
    result.innerHTML=(`<strong> ${res} </strong>`);
}

function mo2(){
    res = Number(num1.value)%Number(num2.value);
    result.innerHTML=(`<strong> ${res} </strong>`);

}




