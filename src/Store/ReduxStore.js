import { configureStore } from "@reduxjs/toolkit";
import SliceSearchSugg from '../Store/SlicerSearchSuggestion';
import searchResults from '../Store/SlicerSearchResults';
import ToggleSidebarSlicer from '../Store/SideMenubarSlicer';

const store = configureStore({
    reducer : {
        ReduxStore : SliceSearchSugg,
        searchResult : searchResults,
        toggleSidebar : ToggleSidebarSlicer,
    }
});

export default store;