import axios from "axios";
class MeetingsService {
    async getByDevTeamId(devTeamId) {
        const { data } = await axios.get(`${import.meta.env.VITE_REST_SERVER_URL}/meetings/${devTeamId}`);
        return data;
    }
    async create(draft) {
        // console.log(draft);
        const { data } = await axios.post(`${import.meta.env.VITE_REST_SERVER_URL}/meetings`, draft);
        // console.log(data);
        return data;
    }
}
export default new MeetingsService();
