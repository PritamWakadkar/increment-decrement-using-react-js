 import React from 'react'
import { useState } from 'react'
 
 const App = () => {
   
  const [num , setNum]= useState(0)
        
   function incre(){
        
       setNum(num+1)
   }

   function decre(){
           
    setNum(num-1);

   }
   function jump5(){
           
    setNum(num+5);

   }
  

   return (
     <div className='box'>
      <h1>{num}</h1>
       <div className="btn">
        <button  onClick={incre} className='' >increase</button>
       <button onClick={decre}>decrease</button>
       <button onClick={jump5}>jump by 5</button>
       </div>
     </div>
   )
 }
 
 export default App
 