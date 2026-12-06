import {configureStore} from '@reduxjs/toolkit'
import OLTReducer from '../features/OLTSlice'

export const store = configureStore({
    reducer:{
        OLT: OLTReducer,
    }
})