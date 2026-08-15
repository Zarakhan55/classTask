let age=15;
alert("I am " + age + " years old");

let visitCount = localStorage.getItem("visitCount");

if (visitCount === null) {
    visitCount = 1;
} else {
    visitCount++;
}

localStorage.setItem("visitCount", visitCount);

document.write("<p>You have visited this site " + visitCount + " times</p>");

///////////////////////////////////////////////////////
let birthYear = 1990;

document.write("My birth year is " + birthYear + "<br>");

let Type = typeof(birthYear);

document.write("Data type of my declared variable is " + Type);
/////////////////////////////////////////////////////
