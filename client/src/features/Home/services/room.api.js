import axios from "axios";

const api = axios.create({
    baseURL: '/api/room',
    withCredentials: true
})

export async function createRoom(data) {
    try {
        const res = await api.post('/create', data)
        return res.data
    } catch (error) {
        console.log("Error in create room call: ", error.response?.data?.message);
        throw error;
    }
}

export async function getRoom(id) {
    try {
        const res = await api.get(`/get/${id}`);
        return res.data
    } catch (error) {
        console.log("Error in get room call: ", error.response?.data?.message);
        throw error;
    }
}

export async function joinRoom(roomId) {
    try {
        const res = await api.post(`/join/${roomId}`);
        return res.data
    } catch (error) {
        console.log("Error in join room call: ", error.response?.data?.message);
        throw error;
    }
}

export async function addSong(file,roomId) {
    
    try {
        const formData = new FormData();
        formData.append('audio', file);

        const res = await api.post(`/add-song/${roomId}`, formData);
        return res.data;
    } catch (error) {
        console.log("Error in add song call: ", error.response?.data?.message);
        throw error;
    }
}