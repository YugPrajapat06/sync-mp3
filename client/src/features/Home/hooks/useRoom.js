import { login } from '../../auth/services/auth.api.js';
import { addSong, createRoom, getRoom, joinRoom } from '../services/room.api.js'
import { setCurrentRoom, setError, setLoading, setSong } from '../slices/room.slice.js'
import { useDispatch } from 'react-redux';


export function useRoom() {
    const dispatch = useDispatch();

    async function handleCreateRoom(data) {
        try {
            dispatch(setLoading(true))
            dispatch(setError(null))
            const res = await createRoom(data)
            dispatch(setCurrentRoom(res.room))
            return res.room
        } catch (error) {
            console.log(error.response?.data?.message);
            dispatch(setError(error.response?.data?.message || "Something wrong in create room"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleGetRoom(id) {
        try {
            dispatch(setLoading(true))
            dispatch(setError(null))
            const res = await getRoom(id)
            dispatch(setCurrentRoom(res.room))
            return res.room
        } catch (error) {
            console.log(error.response?.data?.message);
            dispatch(setError(error.response?.data?.message || "Something wrong in get room"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleJoinRoom(roomId) {
        try {
            dispatch(setLoading(true))
            dispatch(setError(null))
            const res = await joinRoom(roomId)
            dispatch(setCurrentRoom(res.room))
            return res.room
        } catch (error) {
            console.log(error.response?.data?.message);
            dispatch(setError(error.response?.data?.message || "Something wrong in join room"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleAddSong(file , roomId) {
        console.log("Handle Add Song Hook file: ", file);
        
        
        try {
            dispatch(setLoading(true))
            dispatch(setError(null))
            const res = await addSong(file, roomId)
            dispatch(setSong(res.song))
            return res.song
        } catch (error) {
            console.log(error.response?.data?.message);
            dispatch(setError(error.response?.data?.message || "Something wrong in add song in room"))
        } finally {
            dispatch(setLoading(false))
        }
    }


    return {
        handleAddSong,
        handleCreateRoom,
        handleGetRoom,
        handleJoinRoom
    }
}
