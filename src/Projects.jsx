import { Link, Route, Routes } from "react-router-dom";
import Domestic from "./Domestic";
import International from "./International";

function Projects(props) {
    return <><h1 style={{ backgroundColor: 'blue', color: 'yellow' }}>
        This is Projects page
    </h1>
        <Link to="/dom">Domestic</Link>&nbsp;| &nbsp;
        <Link to="/int">International</Link>
        <Routes>
            <Route Component={Domestic} path="/dom"></Route>
            <Route Component={International} path="/int"></Route>
        </Routes>
    
    </>
}

export default Projects;