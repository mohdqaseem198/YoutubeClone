import { createSlice } from "@reduxjs/toolkit";
import reducer from "./SlicerSearchSuggestion";

const slicerSearchResults = createSlice({
    name : 'searchResults',
    initialState : {
        data : {}
    },

    reducers : {
        AddResult : (state, action) => {
            const {key, value} = action.payload;
            state.data[key] = value;
        }
    }
});

export default slicerSearchResults.reducer;
export const {AddResult} = slicerSearchResults.actions;