import axios from "axios";
import type { DevelopmentGroup } from "../models/DevGroup";

class GroupService {
    async getDevGroups(): Promise<DevelopmentGroup[]> {
        const { data } = await axios.get<DevelopmentGroup[]>(`${import.meta.env.VITE_REST_SERVER_URL}/groups`);
        return data;
    }

}

export default new GroupService();
