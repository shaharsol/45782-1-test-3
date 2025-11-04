import { Navigate, Route, Routes } from "react-router-dom";
import List from "../../meetings/list/List";
import NewProduct from "../../meetings/new/NewMeeting";
import NotFound from "../not-found/NotFound";

export default function Main() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/meetings" />} />
            <Route path="/meetings" element={<List />} />
            <Route path="/new-meeting" element={<NewProduct />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
