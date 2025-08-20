import { createSlice } from "@reduxjs/toolkit";
import type { SortingState } from "@tanstack/react-table";


export interface Company {
    companyname: string;
    industry: string;
    joinedOn: string;
    status: string;
    [key: string]: string | any;
  }
  

export  interface CompanyState {  

    companies:Array<Company>;
    sorting:SortingState;
    rowSelection: Record<string, boolean>;
    loadingData:boolean;
    statusFilter:string;
    filtersOn:boolean;

  }

  const initialState:CompanyState  ={
        companies:[
            {
              companyname: "Tech Innovations Inc.",
              industry: "Tech",
              joinedOn: "01/05/2024",
              status: "Active",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Tech",
              joinedOn: "01/05/2024",
              status: "Reported",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Environment",
              joinedOn: "01/05/2024",
              status: "Active",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Finance",
              joinedOn: "01/05/2024",
              status: "Reported",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Tech",
              joinedOn: "01/05/2024",
              status: "Active",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Finance",
              joinedOn: "01/05/2024",
              status: "Active",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Tech",
              joinedOn: "01/05/2024",
              status: "Reported",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Finance",
              joinedOn: "01/05/2024",
              status: "Active",
            },
            {
              companyname: "Tech Innovations Inc.",
              industry: "Tech",
              joinedOn: "01/05/2024",
              status: "Active",
            },
          ],
        
        sorting: [],
        rowSelection:{},
        loadingData:false,
        statusFilter:'All',
        filtersOn:false,
      
  } 


const companySlice = createSlice({
    name:'companies',
    initialState,
    reducers:{
        setRowSelection:(state,action)=>{
            state.rowSelection = {...action.payload};
        },

        setSorting:(state,action)=>{
            state.sorting.push(action.payload);
        },
        setStatusFilter:(state,action)=>{
            state.statusFilter = action.payload;
            state.statusFilter != 'All'? state.filtersOn = false : state.filtersOn = true;
        },
      
    }
})


export const {setRowSelection,setSorting,setStatusFilter} = companySlice.actions;
export default companySlice.reducer;

