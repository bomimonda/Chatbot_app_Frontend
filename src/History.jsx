import axios from "axios";
import React, { useMemo } from "react";
import { useCallback } from "react";
import { useSelector,useDispatch } from "react-redux";

import { byday } from "./Redux";
const History = ( ) => {
  //  console.log(data[data.length-1].user);

  // if (length22 !== false) {
  //   console.log(length22);
  // }
let date=new Date()
let dispatch=useDispatch()


  let light=useSelector((state)=>{
   
  return  state.AI.light
    
  })


  let length22=useSelector((state)=>{
   
  return  state.AI.length22
    
  })




 function Data1(id) {
// console.log(id);


// setdata(id.items)
  // console.log(length22);
  
  // console.log(id);
  
  // let res=await axios.post("http://localhost:1500/date",{id:id})
  // console.log(res.data.data[0].items);
  // setdata(res.data.data[0].items)
  
}



let a=`${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`

// let length22=false


 

  return (
    <div>
      <aside
        className={`w-[100%] ${
          light == false ? "bg-[#140B1E]" : "bg-white"
        } border-r border-gray-800`}
      >
        <div className="history h-[64px]  border-[#261339] border-b-[1px]  w-[100%] ">
          <div className="mt-[10px] items-center pl-[15px] flex mb-[10px]">
            <img
              src="423109.png"
              className="h-[55px] bg-white rounded-full w-[60px]"
              alt=""
            
            />
            <h1
              className={`text-[25px] ml-[5rem] ${
                light == false ? "text-white" : "text-black"
              } font-bold`}
            >
              History
            </h1>
          </div>
        </div>
        <div className="px-[10px] my-[15px] py-[10px]">
          <div className="relative">
            <input
              type="search"
              placeholder="Search"
              className={` ${
                light == false ? "bg-gray-800" : "bg-black"
              } rounded-[5px] w-[100%] py-2 pl-10 pr-4 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary`}
            />
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
               
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        <div className="overflow-y-scroll no-scrollbar  h-[calc(100vh-5rem)]">
          <div className="px-2 space-y-1">
            {length22 !== false ? (
              <div className="do">
                {length22.data.slice().reverse().map((val, ind) => {
               
                  
                  return (
                    <>
                      <div
                      onClick={()=>{
                      dispatch(byday(val.items))
                      }}
                      key={ind}
                        className={`p-3 hover:bg-gray-800 rounded-[5px] mb-[15px] ${
                          light == false ? "bg-[#261339] " : "bg-[black]"
                        } flex flex-col items-start gap-3`}
                      >
                        <div className="flex items-center relative  w-[100%] ">
                          <p className="text-[18px] pl-[20px] text-white truncate">
                               {val.date==a?"Today":"Yesterday"}
                          </p>

                         
                        </div>
                        {/* <div className="content">
                            {
                                length22!==false?<div className="show">
                                    {
                                        val.items.slice().reverse().map((val1,ind)=>{
                                            return(
                                                <p className="text-white cursor-pointer  hover:bg-gray-800 w-[21rem] rounded-[10px]  px-[20px] py-[10px]  text-[19px] mt-[15px] bg-[#BF83FC]">{val1.user}</p>
                                            )
                                        })


                                    }
                                </div>:""
                            }
                        </div> */}
                      </div>
                    </>
                  );
                })}
              </div>
            ) : (
              ""
            )}
            {/* <div
              class={`p-3 rounded-[5px] mb-[15px] ${
                light == false ? "bg-[#261339]" : "bg-[black]"
              } hover:bg-gray-800 flex items-center gap-3`}
            >
              <div class="flex items-center relative gap-x-[1rem] min-w-0 ">
                <p class="text-[18px] pl-[20px] text-white truncate">
                  {data.length > 0 ? data[data.length - 1].user : ""}
                </p>

                <span class="text-xs absolute left-[19.5rem] text-white">
                  4m
                </span>
              </div>
            </div>
            <div
              class={`p-3 rounded-[5px] mb-[15px] ${
                light == false ? "bg-[#261339]" : "bg-[black]"
              } hover:bg-gray-800 flex items-center gap-3`}
            >
              <div class="flex items-center relative gap-x-[11rem] min-w-0 ">
                <p class="text-[18px] pl-[20px] text-white truncate">
                  {data.length > 0 ? data[data.length - 2].user : ""}
                </p>
                <span class="text-xs absolute  left-[19.5rem] text-white">
                  4m
                </span>
              </div>
            </div> */}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default History;
