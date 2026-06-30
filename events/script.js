const grandParent  = document.querySelector('#grandParent');
const parent = document.querySelector('#parent')
const child = document.querySelector('#child')

// grandParent.addEventListener('click', ()=>{
//     console.log("Grand Parent");
// })
// parent.addEventListener('click', ()=>{
//     console.log("Parent");
// })
// child.addEventListener('click', ()=>{
//     console.log("Child");
// })
grandParent.addEventListener('click', ()=>{
    console.log("Grand Parent - Event bubbling");
})
parent.addEventListener('click', ()=>{
    console.log("Parent - Event bubbling");
})
child.addEventListener('click', ()=>{
    console.log("Child - Event bubbling");
})
grandParent.addEventListener('click', ()=>{
    console.log("Grand Parent - Event Capturing");
},true)
parent.addEventListener('click', ()=>{
    console.log("Parent - Event Capturing");
},true)
child.addEventListener('click', ()=>{
    console.log("Child - Event Capturing");
},true)