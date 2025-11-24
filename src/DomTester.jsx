import React from "react";
import Portal from "./Portal";

class DomTester extends React.Component {
    state =
        {
            on: false
        }
    toggle = () => {
        this.setState({ on: !this.state.on });
    }
    render() {
        return <>
            <header>
                <h1>Welcome to React Portal</h1>
                <React.Fragment>
                    <button onClick={this.toggle}>Toggle Portal</button>
                    <Portal>
                        {
                            this.state.on?<h1>This is a portal</h1>:null
                        }
                    </Portal>
                </React.Fragment>
            </header>
        </>
    }
}

export default DomTester;