import React from "react";

//Higher order component
var newData = {
    data: 'Data from HOC.....',
    dataa:['Physics','Nuclear Physics','Mechanics','Quantum Electrodynamics','Quantum Mechanics']
}
var MyHoc = ComposedComponent => class extends React.Component{
    componentDidMount() {
        this.setState({ data: newData.data });
        this.setState({ dataa: newData.dataa });
    }
    render() {
        return <ComposedComponent {...this.props} {...this.state} />
    }     
}

class MyComponent extends React.Component{
    render() {
        return <>
            <h1 style={{ backgroundColor: 'yellow', color: 'rebeccapurple' }}>
                {this.props.data}
            </h1>
           {JSON.stringify(this.props.dataa)}
        </>
    }
}

export default MyHoc(MyComponent);