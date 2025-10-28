import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

export const api = {
  // Projects
  getProjects: async () => {
    const response = await axiosInstance.get("/projects")
    return response.data
  },

  getProject: async (id) => {
    const response = await axiosInstance.get(`/projects/${id}`)
    return response.data
  },

  createProject: async (projectData) => {
    const response = await axiosInstance.post("/projects", projectData)
    return response.data
  },

  updateProject: async (id, projectData) => {
    const response = await axiosInstance.put(`/projects/${id}`, projectData)
    return response.data
  },

  deleteProject: async (id) => {
    const response = await axiosInstance.delete(`/projects/${id}`)
    return response.data
  },
}
