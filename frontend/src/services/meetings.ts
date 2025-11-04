import axios from "axios";
import type { Meeting } from "../models/Meeting";
import type { MeetingDraft } from "../models/MeetingDraft";

class MeetingsService {
    async meetingsByGroup(groupId: string): Promise<Meeting[]> {
        const { data } = await axios.get<Meeting[]>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings/${groupId}`);
        return data;
    }
    async createMeeting(draft: MeetingDraft): Promise<Meeting> {
        const { data } = await axios.post<Meeting>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings`, draft);
        return data;
    }
}



export default new MeetingsService();
