// Chapter 10
// Q no 1
var a = prompt("Saylani ke head office ka name");

if ( a == "Bahadrabad") {
   alert("G Bhai Ok Ha");
};


// Q no2
// var sir = "kamil raza";
// var users = prompt("Hamari Smit classes ki Sir Kon hai"); 

// if ( users.toLowerCase() == sir) {
//  alert("Ok");
// };

// Q no 3
var correctAns1 = "Hyper text markup language";
var correctAns2 = "Cascading style sheet";
var correctAns3 = "Programming language ha";
var score = 0;
var grade ;

var answer1 = prompt("HTML ki Full Form ?");

if (answer1 == correctAns1) {
    score++;
}

var answer2 = prompt("CSS ki Full Form ?");

if (answer2 == correctAns2) {
    score++;
}


var answer3 = prompt("JAVASCRIPT ki Full Form ?");

if ( answer3 == correctAns3) {
    score++;
}


if (score == 3) {
    grade = "A+";
}

if (score == 2) {
    grade = "B";
}

if (score == 1) {
    grade = "C";
}

if (score == 0) {
    grade = "Failed";
}


console.log("Your grade is" , grade);
console.log("Your score is" , score);


// Chapter 11
// Q no 1

var items = ['cake','samose','snake','biscuit']
var usersName = prompt("enter your abkri items")

if (items.indexOf(usersName.toLowerCase()) != -1){
    console.log(usersName, "avilabe abkri")
}

else {
    console.log(usersName,"not avilabe abkri")
}


