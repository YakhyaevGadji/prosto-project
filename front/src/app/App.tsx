import {BrowserRouter, Route, Routes} from "react-router";
import {AuthPage} from "@/pages/auth";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/auth" element={<AuthPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
