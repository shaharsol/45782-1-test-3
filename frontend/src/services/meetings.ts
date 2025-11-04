import axios from "axios";
import { Meeting } from "../models/Meeting";
import { MeetingDraft } from "../models/MeetingDraft";

class MeetingsService {
    async getByDevTeamId(devTeamId: string): Promise<Meeting[]> {
        const { data } = await axios.get<Meeting[]>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings/${devTeamId}`);
        return data;
    }

    async create(draft: MeetingDraft): Promise<Meeting> {
        // console.log(draft);
        const { data } = await axios.post<Meeting>(`${import.meta.env.VITE_REST_SERVER_URL}/meetings`, draft);
        // console.log(data);
        return data;
    }


}

export default new MeetingsService();
