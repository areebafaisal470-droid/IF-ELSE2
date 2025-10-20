//program 6
let items= prompt("How many items you are buying?");
if(items < 10){
       i= items * 3360;
       console.log(i);
}else if(items>=10 && items <=99){
    j= items* 2800;
    console.log(j);
}else if(items>=100){
    k= items* 1960;
    console.log(k);
}else{
    console.log("Invalid Entry");
}
//Program 7
let num= prompt("Enter a year:");
if (num /4 ===0){
    console.log("It is a leap year");
}else if(num/100===0 && num/400===0){
    console.log("It is a leap year");
}else{
    console.log("It is not a leap year");
}
//Program 8
let num1=prompt("Enter a number to find divisors:");
console.log(`Divisors of ${num1} are :`);
for (let i = 1; i <= num1; i++){
    if (num1 % i === 0) {
        console.log(i);
    } else {
        console.log(i + " is not a divisor");
    }
}
//Program 9
for(let i=1;i<=10; i++) {
    let number1=Math.trunc(Math.random()* 10)+1;
    let number2=Math.trunc(Math.random()* 10)+1;
    let answer=(prompt(`Question ${i} : ${number1} * ${number2}=?`));
    let correctanswer=number1 * number2;
    if (answer===correctanswer){
        console.log("Right!");
    }else{
        console.log(`Wrong. The answer is ${correctanswer}.`);
    }
}
//Program 10
for (let candies=1; candies< 200; candies++){
    if (candies % 5===2 && candies % 6===3 && candies % 7===2){
        console.log("The number of candies in the bowl is: "+ candies);
    }
}