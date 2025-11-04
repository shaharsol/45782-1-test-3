import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import './Header.css';
export default function Header() {
    return (_jsx("div", { className: 'Header', children: _jsxs("div", { children: [_jsx(Link, { to: "/meetings", children: "meetings" }), "| ", _jsx(Link, { to: "/new-meeting", children: "new meeting" })] }) }));
}
