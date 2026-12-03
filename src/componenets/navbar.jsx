import {navLink} from "react-router-dom";
function Navbar() {
    return(
    <nav>
        <navLink to="/">Home</navLink>
        <navLink to="/page1">Page 1</navLink>
        <navLink to="/page2">Page 2</navLink>
    </nav>
    )
}
export default Navbar;
