
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./page/Home";
import Header from "./Components/Header/Header";
import Resume from "./Page/Resume";
import Snowfall from "react-snowfall";

function App() {
    return (
        <BrowserRouter>
            <div className="relative min-h-screen">

                
                <Snowfall
                    color="#ffffff"
                    snowflakeCount={200}
                    speed={[0.5, 2]}
                    wind={[-0.5, 2]}
                    radius={[0.5, 3]}
                    style={{
                        position: "fixed",
                        width: "100vw",
                        height: "100vh",
                        top: 0,
                        left: 0,
                        zIndex: 50,
                        pointerEvents: "none",
                    }}
                />

               
                <div className="relative z-10">
                    <Header />

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/resume" element={<Resume />} />
                    </Routes>
                </div>

            </div>
        </BrowserRouter>
    );
}

export default App;
