import { filterSlice } from "@/features/questions-filters/model/filterSlice";
import baseApi from "@/shared/api/baseApi";
import { combineReducers } from "@reduxjs/toolkit";

export const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    filters: filterSlice.reducer,
})