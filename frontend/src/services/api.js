import axios from "axios";

// API base URL configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api";

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Schedule API endpoints
export const scheduleAPI = {
  // Add a new schedule
  addSchedule: async (scheduleData) => {
    try {
      const response = await apiClient.post("/schedule/add", scheduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all schedules
  getAllSchedules: async () => {
    try {
      const response = await apiClient.get("/schedule/all");
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get schedule by ID
  getScheduleById: async (id) => {
    try {
      const response = await apiClient.get(`/schedule/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update schedule
  updateSchedule: async (id, scheduleData) => {
    try {
      const response = await apiClient.put(`/schedule/${id}`, scheduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete schedule
  deleteSchedule: async (id) => {
    try {
      const response = await apiClient.delete(`/schedule/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default apiClient;
