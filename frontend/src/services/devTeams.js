import axios from "axios";
class DevTeamsService {
    async getAll() {
        const { data } = await axios.get(`${import.meta.env.VITE_REST_SERVER_URL}/devTeams`);
        return data;
    }
}
export default new DevTeamsService();
