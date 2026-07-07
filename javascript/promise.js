function login(callback){
    console.log('1.Logging in...');

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('2.Logged in succesfully');
            resolve();
        },5000)
    })
}

function getUser(callback){
    console.log('3.Getting user...');
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('4.User details loaded');
            resolve();
        },2000)
    })
}

function getOrders(callback){
    console.log('5.Getting orders...');
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('6.Orders loaded');
            resolve();
        },1000)
    })
}

function getOrderDetails(){
    console.log('7.Getting orders details...');
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('8.Order details loaded');
            resolve();
        },3000)
    });
}

// login()
// .then(getUser)
// .then(getOrders)
// .then(getOrderDetails);


function getProducts(){
    return new Promise((resolve,reject)=>{
        let success = true;
        setTimeout(()=>{
            if(success){
                resolve('Producrs loaded');
            }else{
                reject('Products loading failed');
            }
        },2000)
    })
}

function getOffers(){
    return new Promise((resolve,reject)=>{
        let success = true;
        setTimeout(()=>{
            if(success){
                resolve('Offers loaded');
            }else{
                reject('Offers loading failed');
            }
        },1000)
    })
}

function getCategories(){
    return new Promise((resolve,reject)=>{
        let success = true;
        setTimeout(()=>{
            if(success){
                resolve('Catergories loaded');
            }else{
                reject('Categories loading failed');
            }
        },3000)
    })
}

// Promise.all([
//     getProducts(),
//     getoffers(),
//     getCategories()
// ])
//     .then((results) => {
//         console.log('success',results);
//     })
//     .catch((error) => {
//         console.error('failed' ,error);
//     });

// Promise.allSettled([
//     getProducts(),
//     getoffers(),
//     getCategories()
// ])
//     .then((results) => {
//         console.log('success',results);
//     })
//     .catch((error) => {
//         console.error('failed' ,error);
//     });

// Promise.race([
//     getProducts(),
//     getoffers(),
//     getCategories()
// ])
//     .then((results) => {
//         console.log('success',results);
//     })
//     .catch((error) => {
//         console.error('failed' ,error);
//     });

// Promise.any([
//     getProducts(),
//     getoffers(),
//     getCategories()
// ])
//     .then((results) => {
//         console.log('success',results);
//     })
//     // .catch((error) => {
//     //     console.error('failed' ,error);
//     // });
//----------------------------------------------------------------------------------------------------------------------------------------------------

// function one() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('1');
//             resolve();
//         }, 1000);
//     });
// }

// function two() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('2');
//             resolve();
//         }, 1000);
//     });
// }

// function three() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('3');
//             resolve();
//         }, 100);
//     });
// }

// function four() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('4');
//             resolve();
//         }, 1000);
//     });
// }

// function five() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('5');
//             resolve();
//         }, 1000);
//     });
// }

// function six() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('6');
//             resolve();
//         }, 100);
//     });
// }

// function seven() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('7');
//             resolve();
//         }, 1000);
//     });
// }

// function eight() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('8');
//             resolve();
//         }, 1000);
//     });
// }

// function nine() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('9');
//             resolve();
//         }, 1000);
//     });
// }

// function ten() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('10');
//             resolve();
//         }, 1000);
//     });
// }

 

// one()
//     .then(() => two())
//     .then(() => three())
//     .then(() => four())
//     .then(() => five())
//     .then(() => six())
//     .then(() => seven())
//     .then(() => eight())
//     .then(() => nine())
//     .then(() => ten())
  
//---------------------------------------------------------------------------------------------------------------------------------------------------


//async functions always return a Promise.
//await pauses execution until the Promise is resolved or rejected.




// function hello(){
//     return Promise.resolve('Hello');
// }
// hello()
// .then(data=> console.log (data));

//  async function hello(){
//     return 'hello';
// }
// hello()
// .then(data=> console.log (data));


// function login() {
//     return new Promise((resolve) => {
//         console.log('1)Logging in..');
//         setTimeout(() => {
//             console.log('2)Logged in');
//             resolve();
//         }, 5000);
//     });
// }

// function getUser() {
//     return new Promise((resolve) => {
//         console.log('3)Getting user..');
//         setTimeout(() => {
//             console.log('4)User details loaded');
//             resolve();
//         }, 2000);
//     });
// }

// function getOrder() {
//     return new Promise((resolve) => {
//         console.log('5)Getting order');
//         setTimeout(() => {
//             console.log('6)Order loaded');
//             resolve();
//         }, 1000);
//     });
// }

// function getOrderDetail() {
//     return new Promise((resolve) => {
//         console.log('7)Getting order details');
//         setTimeout(() => {
//             console.log('8)Order details');
//             resolve();
//         }, 3000);
//     });
// }

// async function loadData() {
//     await login();
//     await getUser();
//     await getOrder();
//     await getOrderDetail();

// }
// loadData();