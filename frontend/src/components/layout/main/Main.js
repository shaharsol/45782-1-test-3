import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigate, Route, Routes } from "react-router-dom";
import List from "../../meetings/list/List";
import NewProduct from "../../meetings/new/NewMeeting";
import NotFound from "../not-found/NotFound";
export default function Main() {
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/meetings" }) }), _jsx(Route, { path: "/meetings", element: _jsx(List, {}) }), _jsx(Route, { path: "/new-meeting", element: _jsx(NewProduct, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFound, {}) })] }));
}
