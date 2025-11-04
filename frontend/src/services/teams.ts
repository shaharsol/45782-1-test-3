import axios from "axios"
import { Team } from "../models/Team"

class TeamsServices {
    async getAll(): Promise<Team[]> {
        const { data } = await axios.get<Team[]>(`${import.meta.env.VITE_REST_SERVER_URL}/teams`)
        return data
    }
}

const teamsServices = new TeamsServices()
export default teamsServices