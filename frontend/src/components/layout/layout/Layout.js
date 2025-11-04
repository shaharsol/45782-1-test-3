import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Footer from '../footer/Footer';
import Header from '../header/Header';
import Main from '../main/Main';
import './Layout.css';
export default function Layout() {
    return (_jsxs("div", { className: 'Layout', children: [_jsx("header", { children: _jsx(Header, {}) }), _jsx("main", { children: _jsx(Main, {}) }), _jsx("footer", { children: _jsx(Footer, {}) })] }));
}
