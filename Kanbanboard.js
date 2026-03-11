/*let firstname = "George";

let person = {
    firstname: "George",
    lastname: "Tsinganos",
    age: 32,
    city: "Patras",
    hobies: "Movies,Games,Anime"
};

*/
/*console.log(person);

let numbers = [5, 7, 13, 21];

function greet() {
  console.log("Hello, World!");
}
let sayHello = greet;

let person1 = {...person};

person1.age = 30;

let change = person1.firstname.replaceAll("e","a");

let spl = person.hobies.split(",");


let names = ["Geo","Nick","Chris","Tom","John","Jim","Jack","Joe","Jean"]
let pos = names.indexOf("Tom");


let date = 1993

if (date <= 1979) {
    console.log("You are born in the 70s");
} else if (date <= 1989) {
    console.log("You are born in the 80s");
} else if (date <= 1999) {
    console.log("You are born in the 90s");
} else if (date <=2009) {
    console.log("You are born in the 00s");
} else if (date <=2010) {
    console.log("You are very young");
} 

switch (true) {
    case (date <= 1979):
        console.log("You are born in the 70s");
        break;
    case (date <= 1989):
     console.log("You are born in the 80s");
        break;
    case (date <= 1999):
        console.log("You are born in the 90s");
        break;
    case (date <= 2009):
        console.log("You are born in the 00s");
        break;
    default:
        console.log("You are very young");
}

function fib(i) {
    if (i === 0 || i === 1) {
        return i;
    } else {
        return fib(i -1) + fib(i - 2);
    }
}

console.log(fib(2));
*/
/*
function par() {
document.querySelector('body');
document.createElement('p');
document.appendChild('body');
}

console.log(par);
*/

/*localStorage.setItem("username", "George");
const username = localStorage.getItem("username");
console.log(username);
localStorage.removeItem("username");
localStorage.clear();

const user = {
    name: "GEO",
    age: 32
};

localStorage.setItem("user", JSON.stringify(user));
let storedUser = 
JSON.parse(localStorage.getItem("user"));

JSON.parse(localStorage.getItem("username"));

console.log("Start");

setTimeout(() => {
    console.log("Async task finished");
}, 1) ;

console.log("end");
*/
/*const promise = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve("Operation successful");
    } else reject("Something went wrong");
});

promise.then(result => {
    console.log(result);
})
.catch(error => {
    console.error(error);
});
*/

/*function fecthUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name:"Alice"
            });
        }, 1000);
    });
}

fecthUser()
    .then(user => user.id)
    .then(id => {
        console.log("User ID:", id)
    .catch(err => {
        console.error(err.message);
    })    
    });
*/
/*fecthUser()
    .then(user => {
        throw new Error("Unexpected error");
    })
    .catch(err => {
        console.error(err.message);
    });
*/

/*fetch("/config.json")
    .then(res => res.json())
    .then(data => {
        console.log(data.backround_color);
    });
*/

function changeColor() {
    fetch("/config.json")
    .then(res => res.json())
    .then(data => {
        console.log(data);
    });
}
changeColor.apply()

/*let li = document.querySelectorAll(".words").style.color= color */
