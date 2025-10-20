//Program 1
let length=prompt("Enter length in cm");
if(length<1){
    console.log("Invalid entry");
}else{
    inches=length/2.54;
    console.log(inches);
}
//Program 2
let temp=prompt("Enter a temperature:");
let unit=prompt("In what units the temperature is? Celcius or Fahrenheit");
if(unit=="Celcius"){
  let fahrenheit=59*Celcius + 32;
    console.log(fahrenheit);
}else if(unit=="Fahrenheit"){
   let celcius= 5/9 *(fahrenheit-32);
    console.log(celcius);
}else {
    console.log("Enter temperature in units");
}
//Program 3
let i=prompt("Enter temperature in celcius");
if(i< -273){
    console.log("Temperature is invalid because it is below absolute zero");
}else if(i===-273){
    console.log("Temperature is absolute 0");
}else if(i> -273 && i<0){
    console.log("Temperature is below freezing");
}else if(i === 0){
    console.log("Temperature is at freezing point");
}else if(i> 0 && i<100){
    console.log("Temperature is in the normal range");
}else if(i === 100){
    console.log("Temperature is at boiling point");
}else if(i > 100){
    console.log("Temperature is above the boiling point");
}else{
    console.log("Invalid entry");
}
//Program 4
let credits=prompt("how many credits they have taken?");
if(credits<= 23){
    console.log("Student is a freshman");
}else if(credits>= 24 && credits<=53){
    console.log("Students are a sophomore");
}else if(credits>= 54 && credits<=83){
    console.log("Students are  juniors");
}else if(credits>= 84){
    console.log("Students are seniors");
}else{
    console.log("invalid entry")
}
//Program 5
const randomno=Math.trunc(Math.random()* 10)+1;
console.log(randomno);
let guess=prompt("Guess the secret number between 1 and 10");
if(guess===randomno){
    console.log("You guess the right number");
}else{
    console.log("You guess the wrong number");
}

