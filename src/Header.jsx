import React from "react";

class Header extends React.Component{
    constructor(props) {//0
        super(props);
        this.state = {
            fav:'red'
        }
    }

    componentDidMount() {//1
        setTimeout(() => {
            this.setState({fav:'blue'})
        }, 5000);
    }

    getSnapshotBeforeUpdate( prevProp,prevState) {//2
        console.log(prevState.fav);
        return null;
    }

    componentDidUpdate() {//3
        console.log("current color ",this.state.fav);
    }
    render() {//4
        return <>
            <h1 style={{backgroundColor:this.state.fav}}>My Favorite color is { this.state.fav}</h1>
        </>
    }

}

export default Header;