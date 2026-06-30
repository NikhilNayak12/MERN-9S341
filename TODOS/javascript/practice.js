console.log('Start');

setTimeout(()=>{
    // console.log('Hello');
    let num = 5;
    for(let i=1; i<1000; i++){
        num *= i;
    }
    console.log('End of setTimeout');
},0)

console.log('End');  

//The function inside setTimeout is sent into callback queue after the timer ends
//Microtask Callback Queue - it is given priority over Macrotask Calbback Queue

// console.log('1');
// Promise.resolve().then(()=> console.log('9'));
// console.log('2');
// setTimeout(()=> console.log('3'),3000);
// console.log('4');
// setTimeout(()=> console.log('5'),1000);
// Promise.resolve().then(()=> console.log('8'));
// console.log('6');
// setTimeout(()=> console.log('7'),2000);

// Output - 1 2 4 6 9 8 5 7 3

// function sixth(){
//     console.log('6');
//     console.log('6*');
// }

// function fifth(){
//     console.log('5');
//     sixth();
//     console.log('5*');
// }

// function fourth(){
//     console.log('4');
//     fifth();
//     console.log('4*');
// }

// function third(){
//     console.log('3');
//     fourth();
//     console.log('3*');
// }

// function second(){  
//     console.log('2');
//     third();
//     console.log('2*');
// }

// function first(){
//     console.log('1');
//     second();
//     console.log('1*');
// }

// first();
