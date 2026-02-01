import { createSlice } from "@reduxjs/toolkit";

const slicer = createSlice({
    name : 'SliceSearchSugg',
    initialState : {
        items : {}
    },
    
    reducers : {
        Add : ((state, action) => {
            const {key, value} = action.payload;
            state.items[key] = value;
        }),
    }
});

export  default slicer.reducer;
export const {Add} = slicer.actions;