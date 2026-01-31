var input1 = prompt("enter number 1 :");
var input2 = prompt("enter number 2 :");
var input3 = prompt("enter number 3 :");
var max,min;

if ( input1 >= input2 && input1 >= input3 ){
    input1 = max;
}
else if ( input2 >= input1 && input2 >=input3 ){
    max = input2;
}
else {
    max = input3;
}

if ( input1 <= input2 && input1 <= input3 ){
    min = input1;
}
else if ( input2 <= input1 && input2 <= input3 ){
    min = input2;
}
else {
    min = input3;
}
document.getElementById("max-num").innerHTML = "max element ::" + " " + max;
document.getElementById("min-num").innerHTML = "min element ::" + " " + min;

