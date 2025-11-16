import React from 'react'
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import { dark } from './Redux';
import { useDispatch,useSelector } from 'react-redux';
const Head = () => {
    let dispatch=useDispatch()


  let light=useSelector((state)=>{
   
  return  state.AI.light
    
  })



  function change() {
       dispatch(dark())
  }

  return (
    <div>
        
       <header className="p-4 border-b-[1.5px]  sticky top-[0px] border-gray-800 mb-[40px]   border-b-[#261339] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  
                         <h1 className={`text-[25px] text-white  font-bold`}>Chatbot AI</h1>
                       
                    
                    <span className="text-sm text-gray-400"></span>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={()=>{
                             
                        change()
                    }}  className={`w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-[#BF83FC] `}>
                        
                        {light==false?<CiDark className='text-[25px]' />:<CiLight className='text-[25px]' />}
                       
                    </button>
                    <button className={`w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-[#BF83FC] `}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path  strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                        </svg>
                    </button>
                </div>
            </header>
    </div>
  )
}

export default Head
