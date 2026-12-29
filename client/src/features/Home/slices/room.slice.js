import { createSlice } from '@reduxjs/toolkit';

const roomSlice = createSlice({
    name: 'room',
    initialState: {
        currentRoom : null,
        song: null,
        loading: false,
        error : null
    },
    reducers: {
        setCurrentRoom: (state, action)=> {
            state.currentRoom = action.payload;
        },
        setSong : (state, action) => {
            state.song = action.payload;
        },
        setLoading : (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        }
    }
})

export const { setCurrentRoom, setError, setLoading, setSong } = roomSlice.actions;
export default roomSlice.reducer;