let count=0;
const countElement = document.getElementById('count');
const dec = document.getElementById('decrease');
const res = document.getElementById('reset');
const inc = document.getElementById('increase');

dec.addEventListener('click', () => {
    count--;
    countElement.innerText = count;
})

res.addEventListener('click',()=>{
    count=0;
    countElement.innerText = count;
})

inc.addEventListener('click',()=>{
    count++;
    countElement.innerText = count;
})

// let count=0;
// const countEle = document.getElementById('count');

// function decrease(){
//     count--;
//     countEle.innerText = count;
// }

// function reset(){
//     count=0;
//     countEle.innerText = count;
// }

// function increase(){
//     count++;
//     countEle.innerText = count;
// }