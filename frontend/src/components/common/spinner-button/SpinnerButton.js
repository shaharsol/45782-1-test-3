import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './SpinnerButton.css';
import spinnerSource from '../../../assets/loading1.gif';
export default function SpinnerButton(props) {
    const { buttonText, loadingText, isSubmitting, onClick } = props;
    return (_jsxs("div", { className: 'SpinnerButton', children: [!isSubmitting && _jsx("button", { onClick: onClick, children: buttonText }), isSubmitting && _jsxs("span", { children: [loadingText, "...", _jsx("i", { children: _jsx("img", { src: spinnerSource }) })] })] }));
}
