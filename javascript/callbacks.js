// console.log('Start');

// setTimeout(()=>{
//     // console.log('Hello');
//     let num = 5;
//     for(let i=1; i<1000; i++){
//         num *= i;
//     }
//     console.log('End of setTimeout');
// },0)

// console.log('End');  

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

// -------

function login(callback){
    console.log('1.Logging in...');
    setTimeout(()=>{
        console.log('2.Logged in succesfully');
        callback();
    },5000)
}

function getUser(callback){
    console.log('3.Getting user...');
    setTimeout(()=>{
        console.log('4.User details loaded');
        callback();
    },2000)
}

function getOrders(callback){
    console.log('5.Getting orders...');
    setTimeout(()=>{
        console.log('6.Orders loaded');
        callback();
    },1000)
}

function getOrderDetails(){
    console.log('7.Getting orders details...');
    setTimeout(()=>{
        console.log('8.Order details loaded');
    },3000)
}  

// login();
// getUser();
// getOrders();
// getOrderDetails();

// 1 3 5 7 6 4 8 2

// login(()=>{
//     getUser(()=>{
//         getOrders(()=>{
//             getOrderDetails()
//         })
//     })
// })


function one(callback){
    console.log('1');
    callback();
}

function two(callback){
    console.log('2');
    callback();
}

function three(callback){
    console.log('3');
    callback();
}

function four(callback){
    console.log('4');
    callback();
}

function five(callback){
    console.log('5');
    callback();
}

function six(callback){
    console.log('6');
    callback();
}

function seven(callback){
    console.log('7');
    callback();
}

function eight(callback){
    console.log('8');
    callback();
}

function nine(callback){
    console.log('9');
    callback();
}

function ten(){
    console.log('10');
}

one(()=>{
    two(()=>{
        three(()=>{
            four(()=>{
                five(()=>{
                    six(()=>{
                        seven(()=>{
                            eight(()=>{
                                nine(()=>{
                                    ten();
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});