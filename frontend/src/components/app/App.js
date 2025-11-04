import { jsx as _jsx } from "react/jsx-runtime";
import { BrowserRouter } from 'react-router-dom';
import Layout from '../layout/layout/Layout';
import './App.css';
function App() {
    return (_jsx(BrowserRouter, { children: _jsx(Layout, {}) }));
}
export default App;
