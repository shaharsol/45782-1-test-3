import axios from "axios"
import { Meeting } from "../models/Meeting"
import { MeetingDraft } from "../models/Meeting-draft"

class MeetingsServices {
    async getByTeamId(teamId: string): Promise<Meeting[]> {
        const { data } = await axios.get<Meeting[]>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings/by-team/${teamId}`)
        return data
    }

    async createMeeting(draft: MeetingDraft): Promise<Meeting> {
        const { data } = await axios.post<Meeting>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings`, draft)
        return data
    }
}

const meetingsServices = new MeetingsServices()
export default meetingsServices