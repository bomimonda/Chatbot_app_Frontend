import {configureStore, createAsyncThunk, createSlice,current} from "@reduxjs/toolkit"
import axios from "axios"



export let Get1=createAsyncThunk("AI1/Get1", async()=>{
    let res=await axios.get(`http://localhost:1500/Get`)
    console.log(res);
    
    return res.data
   
    
})

export let post1=createAsyncThunk("AI1/post1", async(a)=>{
    console.log(a);
    
 let res=await axios.post(`http://localhost:1500/send`,a) 
 console.log(res.data);
 return res.data
  

})



let AISlice=createSlice({
    name:"AI1",
    initialState:{
        Data1:[],
        length22:false,
        loading:false,
        light:false
    },


    reducers:{
        dark:(state,action)=>{

            state.light=!state.light
          

           console.log( current(state));
           
            

        },
        byday:(state,action)=>{
              console.log(state);
              console.log(action);

              state.Data1=action.payload
              
              
        },
        add1:(state,action)=>{
            console.log("aaa");
            
             console.log(action.payload);
             state.Data1.push({AI:"",user:action.payload.message})
             
        }

    },

    extraReducers:(builder)=>{

 builder.addCase(Get1.pending,(state,action)=>{
           console.log(state);
           console.log(action);
           state.loading=true
           console.log(current(state));

           
           
          
           
           
        })

        builder.addCase(Get1.fulfilled,(state,action)=>{
           console.log(state);
           console.log(action);
           if (action.payload.data.length>0) {
                 state.Data1=action.payload.data[action.payload.data.length-1].items
           state.length22=action.payload
           }
        //   
           state.loading=false
        //    console.log(current(state));

           
           
          
           
           
        })


        
 builder.addCase(post1.pending,(state,action)=>{
           console.log(state);
           console.log(action);
        
           state.loading=true
        //    console.log(current(state));

           
           
          
           
           
        })

        builder.addCase(post1.fulfilled,(state,action)=>{
           console.log(state);
           console.log(action);
           state.Data1.pop()
           state.Data1.push(action.payload)
           state.loading=false
        //    console.log(current(state));

           
           
          
           
           
        })

    }
})

export let{dark,byday,add1}=AISlice.actions










 export let Store=configureStore({
    reducer:{
     AI:AISlice.reducer
    }
})