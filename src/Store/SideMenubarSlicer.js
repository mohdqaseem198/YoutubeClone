import { createSlice } from "@reduxjs/toolkit";

const SideMenubarSlicer = createSlice({
    name : 'ToggleSidebarSlicer',
    initialState : {
        flag : false,
    },

    reducers:{
        Toggle : ((state, action) => {
            state.flag = !state.flag;
        })
    }
});

export default SideMenubarSlicer.reducer;
export const {Toggle} = SideMenubarSlicer.actions;