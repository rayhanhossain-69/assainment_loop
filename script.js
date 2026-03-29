let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum+= i;
}

console.log("sum = " + sum);

let fruits = ["Apple", "Banana", "Mango", "Orange"];
for (let fruit of fruits) {
    console.log(fruit);
}

for (let i = 1; i <= 20; i++){
    if (i % 2 === 0){
        console.log(i);
    }
}