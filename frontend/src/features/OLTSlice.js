import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api";

const initialState = {
    OLTs: [
        {
            OLT_IP : '10.215.32.47',
            OA_Name : 'NSK',
            dateOfInstallation : '14/10/2024',
            franchisee_Name : 'Sai Services',
            located_at : 'BSNL premises',
            REM_ID : '20261205NSKSaiServ',
        },
        {
            OLT_IP : '10.215.42.72',
            OA_Name : 'PUN',
            dateOfInstallation : '14/12/2024',
            franchisee_Name : 'Prem Services',
            located_at : 'BSNL premises',
            REM_ID : '20261203PUNPremServ',
        },
    ],
    state: 'idle',
    error: null,
    mutationState: false,
};

const getOLTList = createAsyncThunk(
    'OLT/getOLTList',
    async(_, {rejectWithValue}) => {
        try {
            const response = await api.get("/api/OLT/networkelement/")
            console.log("OLT list fetched:", response.data)
            return response.data
        } catch (error) {
            console.error("Error fetching OLT List:", error)
            if(error.response){
                return rejectWithValue(error.response.data)
            }else{
                return rejectWithValue(error.message)
            }
        }
    }
)
const addOLT = createAsyncThunk(
    'OLT/addOLT',
    async(OLT, {rejectWithValue}) => {
        try {
            console.log('x', OLT)
            const response = await api.post("/api/OLT/networkelement/", OLT)
            console.log("OLT added:", response.data)
            return response.data
        } catch (error) {
            console.error("Error fetching OLT List:", error)
            if(error.response){
                return rejectWithValue(error.response.data)
            }else{
                return rejectWithValue(error.message)
            }
        }
    }
)

export const OLTSlice = createSlice({
    name : 'OLT',
    initialState,
    reducers: {},
    extraReducers: (builder) =>{
        builder
            .addCase(getOLTList.pending, (state, action) =>{
                state.status = 'loading';
            })
            .addCase(getOLTList.fulfilled, (state, action) =>{
                state.status = 'succeeded';
                state.OLTs = action.payload;
                // state.mutationState = false;
            })
            .addCase(getOLTList.rejected, (state, action) =>{
                state.status = 'failed';
                state.error = action.payload;
            })

        // =====================================================
            
            .addCase(addOLT.pending, (state, action) =>{
                state.status = 'loading';
            })
            .addCase(addOLT.fulfilled, (state, action) =>{
                state.status = 'succeeded';
                const OLT_added = action.payload;
                state.OLTs.push(OLT_added);
                state.mutationState = ! state.mutationState;
            })
            .addCase(addOLT.rejected, (state, action) =>{
                state.status = 'failed';
                state.error = action.payload;
            })
            
    }
})

export default OLTSlice.reducer
export {getOLTList, addOLT};