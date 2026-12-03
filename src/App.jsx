import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Page1 from "./components/page1";
import Page2 from "./components/page2";
import Page3 from "./components/page3";

function Home() {
    return <h1>Welcome to Home Page</h1>;
}

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/page1" element={<Page1 />} />

                <Route path="/page2" element={<Page2 />} />

                <Route path="/page3" element={<Page3 />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;