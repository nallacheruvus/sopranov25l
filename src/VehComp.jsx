import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const VehComp = (props) => {
    //mapStateToProps
    const counter = useSelector(state => state);//copy what is in store to local app
    const [data, SetData] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then(a => a.json())
            .then(b => SetData(b));
        // console.log(data);
    }, []);
    //mapDispatchToProps
    const dispatch = useDispatch();//send the data from your app to store
    return <>
        <button value="Toyota Camry Zen" onClick={(e) => dispatch({ type: 'Car', value: e.target.value })}>Car</button>
        &nbsp;
        <button value="Bennilli Continental" onClick={(e) => dispatch({ type: 'Bike', value: e.target.value })}>Bike</button>
        <br /><hr /><br />
       {/* <button value={data} onClick={(e) => dispatch({ type: 'Bike', value: e.target.value })}>Send Data</button> */}
        The value in the store is <em><h1>{JSON.stringify(counter)}</h1></em> */
        {/* <table border='1'>
            {
                data.map(n => <tr><td>{n.id}</td><td>{n.title}</td></tr>)
            }
            </table> */}
            
    </>
}

export default VehComp;