import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api/student',
})

export const createStudent = (student) => API.post('/create', student)
export const getStudent = () => API.get('/find')
export const singleStudent = (id) => API.get(`/find/${id}`)
export const updateStudent = (id, student) => API.put(`/update/${id}`, student)
export const DeleteStudent = (id) => API.delete(`/delete/${id}`)
