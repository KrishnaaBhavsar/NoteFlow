import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getallNotes = async() =>{
    const response = await axios.get(`${API_URL}/notes`);
    return response.data.notes;
}

export const createNote = async(noteData)=>{
    const response = await axios.post(`${API_URL}/notes`,noteData);
    return response.data;
}

export const getNoteById = async(id)=>{
    const response = await axios.get(`${API_URL}/notes/${id}`);
    return response.data.note;
}

export const deleteNote = async(id)=>{
    const response = await axios.delete(`${API_URL}/notes/${id}`);
    return response.data;
}