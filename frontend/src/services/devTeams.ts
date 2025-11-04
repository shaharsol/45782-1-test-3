import axios from "axios";
import { DevTeam } from "../models/DevTeam";

class DevTeamsService {
    async getAll(): Promise<DevTeam[]> {
        const { data } = await axios.get<DevTeam[]>(`${import.meta.env.VITE_REST_SERVER_URL}/devTeams`);
        return data;
    }
}

export default new DevTeamsService();
