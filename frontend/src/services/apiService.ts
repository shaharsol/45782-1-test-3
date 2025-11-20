import axios from 'axios';
import { Team, Meeting, NewMeetingDto } from "../models/types";

// Create an axios instance
// We use port 3020 because that is the EXTERNAL port mapped in docker-compose for the backend
const apiClient = axios.create({
    baseURL: 'http://localhost:3020/api', 
    headers: {
        'Content-Type': 'application/json',
    },
});

export const MeetingService = {
    
    // 1. GET: Fetch all teams for the dropdown
    getAllTeams: async (): Promise<Team[]> => {
        try {
            const response = await apiClient.get<Team[]>('/teams');
            return response.data;
        } catch (error) {
            console.error("Error fetching teams", error);
            throw error; // Propagate error so the component can handle it
        }
    },

    // 2. GET: Fetch meetings for a specific team ID
    getMeetingsByTeam: async (teamId: string): Promise<Meeting[]> => {
        try {
            const response = await apiClient.get<Meeting[]>(`/meetings/team/${teamId}`);
            return response.data;
        } catch (error) {
            console.error("Error fetching meetings", error);
            throw error;
        }
    },

    // 3. POST: Add a new meeting
    addMeeting: async (meetingData: NewMeetingDto): Promise<Meeting> => {
        try {
            // The backend returns an object like { message: "...", meeting: { ... } }
            const response = await apiClient.post<{ message: string, meeting: Meeting }>('/meetings', meetingData);
            return response.data.meeting;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            // Handle Axios Errors specifically to extract the backend error message
            if (axios.isAxiosError(error) && error.response) {
                const serverError = error.response.data;
                
                // Logic to extract the specific message sent by your Express backend
                // It checks for a simple 'message' or a Joi 'errors' array
                const errorMessage = serverError.message || 
                                     (serverError.errors ? serverError.errors[0].message : 'An unexpected error occurred');
                
                throw new Error(errorMessage);
            }
            // Handle network errors (e.g., server down)
            throw new Error('Network error or server is unreachable');
        }
    }
};