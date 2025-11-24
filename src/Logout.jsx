import React from "react";
import authContext from "./AuthContext";

class Logout extends React.Component{
    static contextType = authContext;
    render() {
        return <>
            <p style={{backgroundColor:'blue',color:'yellow',fontSize:'x-large'}}>Thanks for visting us please logout as soon as you are done!</p>
            <button onClick={this.context.logout}>Logout</button>
        </>
    }

}

export default Logout;