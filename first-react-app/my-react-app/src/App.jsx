// import { useState } from 'react'
import './App.css'
import StudentData from './components/FormComponent';
// import Hello from './components/Hello';
// import StudentForm from './components/task1';

function App() {

  // let [count,setCount] = useState(0);

  // function reset(){
  //   setCount(0);
  // }
  return (
    <>
    {/* <p>Hello World</p>
    <p>Counter</p>
    <button onClick={()=>setCount(count-1)}>-</button>
    <p>{count}</p>
    <button onClick={()=>setCount(count+1)}>+</button>
    <button onClick={()=>reset()}>reset</button> */}
    {/* <Hello></Hello> */}
    {/* <StudentForm></StudentForm> */}
    <StudentData></StudentData>
    </>
  )
}

export default App