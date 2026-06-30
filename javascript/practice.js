// console.log('A');
// console.log('B');
// console.log('C');

// let a = 5;

// var b = 10;

// function sayHello() {
//     console.log('Hello');
// }

// console.log(a);

// function scope(){
//     if(true){
//         // let num = 5;
//         // const num = 5;
//         var num = 20;
//         // console.log(num);
//     }
//     // console.log(num);
// }
// console.log(num);

// scope();

function createBankAccount(initialBalance){
    return {
        deposit(amount){
            balance += amount;
            console.log(`INR ${amount} is deposited. Current Balance: INR ${balance}`)
        },

        withdraw(amount){
            if(amount>balance){
                console.log('Insufficient funds!!');
                return ;
            }
            balance -=amount;
            console.log(`INR ${amount} is withdrawn . Current Balance : INR ${balance}`)
        },

        getBalance(){
            return balance;
        }
    }
}

const account = createBankAccount(100);
console.log(account,getBalance());
account.deposit(50);
account.withdraw(30);
console.log(account,getBalance());