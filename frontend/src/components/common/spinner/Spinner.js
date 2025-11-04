import { jsx as _jsx } from "react/jsx-runtime";
import './Spinner.css';
import spinnerSource from '../../../assets/loading1.gif';
export default function Spinner() {
    return (_jsx("div", { className: 'Spinner', children: _jsx("img", { src: spinnerSource }) }));
}
