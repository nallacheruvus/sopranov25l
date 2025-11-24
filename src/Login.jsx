import React from "react";
import authContext from "./AuthContext";

class Login extends React.Component{
    static contextType = authContext;
    render() {
        return <>
            <p style={{backgroundColor:'blue',color:'yellow',fontSize:'x-large'}}>Please enter the login for entering our portal</p>
            <button onClick={this.context.login}>Login</button>
        </>
    }

}

export default Login;