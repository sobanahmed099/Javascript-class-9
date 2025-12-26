var date = new Date
document.write(date);

var firstName = prompt("Enter your First Name")
var lastName = prompt("Enter your Last Name")
document.write("<br> Hello, How are you  "  + firstName + " " + lastName)

var input1 = +prompt("Enter a number which you want to add")
var input2 = +prompt("Enter a secound number which you want to add ")
var  sum = input1 + input2
document.write(" <br> " + sum  + " <br>")


function calcu(num1, num2, num3, operator){

    if(operator==="+"){
        return num1 + num2 + num3;
    }
    else if(operator==="*") {
        return num1*num2*num3;
    }
    else if(operator==="-"){
        return num1 - num2 - num3
    }
    else  if(operator==="/"){
        return num1/num2/num3
    }
    else{
        return "Invalid Operator";
    }

}
document.write(calcu(2,3,4,"+"));


function argument(a){
    return a*a
}
document.write(argument(9));


function computefactorial(a){
    for(let i=1;i>=10; ++i){
        if(a===i){
            return
        }
    }
   
}
document.write(computefactorial(3))