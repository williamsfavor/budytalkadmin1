import { createSlice } from "@reduxjs/toolkit";

export interface UIState {
  currentCompayTab: number;
  usersCurrentTab:number;
  postsCurrentTab:number;
  dashStatsCurrentTab:number
  showNavBarModel:boolean
}

const initialState: UIState = {
  currentCompayTab: 1,
  usersCurrentTab:1,
  postsCurrentTab:1,
  dashStatsCurrentTab:1,
  showNavBarModel:false // track the status of the notifications window/ current user window
};

const UISlice = createSlice({
  name: "uistate",
  initialState,
  reducers: {
    changeTab: (state, action) => {
      state.currentCompayTab = action.payload;
    },

    changeUsersTab:(state,action)=>{
      state.usersCurrentTab = action.payload
    },
    changeStatsTab:(state,action)=>{
      state.dashStatsCurrentTab = action.payload
    },

    changePostsCurrentTab:(state, action)=>{
      state.postsCurrentTab = action.payload
    },
    toggleNotificationModel:(state,action)=>{
      state.showNavBarModel = action.payload;
    }
  },
});

export const { changeTab,changeUsersTab,changeStatsTab,toggleNotificationModel } = UISlice.actions;
export default UISlice.reducer;
