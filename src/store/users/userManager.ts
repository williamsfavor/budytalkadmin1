import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { User } from "./userState";
import { apiRequests } from "@/utils/http";

export interface PostInterface {
  userDetails: User|null;
  userDetailsFromApi:[];
  loadingUserDetails:boolean;
  apiError:string|null;
  
}

const initialState:PostInterface = {
    userDetails:null,
    userDetailsFromApi:[],
    loadingUserDetails:true,
    apiError:null

};

// load user details
export const fetchSingleUser = createAsyncThunk('userManager/fetchuser',async (id: string, {rejectWithValue})=>{
     try {
            const response = await apiRequests.getUserById(id);
            if (response.status !== 200) throw new Error('Failed to fetch posts');
            console.log(response.data);
            return response.data.data;
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            return rejectWithValue(errorMessage);
        }
})

//user slice
const singlePostSLice = createSlice({
    name: 'userManager',
    initialState,
    reducers: {
        setUser:(state,action)=>{
            state.userDetails = action.payload;
        }   
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchSingleUser.pending,(state)=>{
            state.loadingUserDetails = true;
            state.apiError = null
        })
        .addCase(fetchSingleUser.fulfilled,(state,action)=>{
            state.userDetails = action.payload;
            state.apiError = null;
            state.loadingUserDetails = false;
        })
        .addCase(fetchSingleUser.rejected,(state,action)=>{
            state.apiError = action.payload as string;
            state.loadingUserDetails = false;
        })
    }
})

export const {setUser} = singlePostSLice.actions;
export default singlePostSLice.reducer;
