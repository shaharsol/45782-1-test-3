import { Navigate, Route, Routes } from "react-router-dom";

import NotFound from "../not-found/NotFound";
import Meetings from "../../devMeetings/meetings/Meetings";
import NewMeeting from "../../devMeetings/new-meeting/NewMeeting";

export default function Main() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/meetings" />} />
            <Route path="/meetings" element={<Meetings />} />
            <Route path="/new-meeting" element={<NewMeeting />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
