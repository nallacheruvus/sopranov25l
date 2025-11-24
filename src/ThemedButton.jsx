import { useContext } from "react";
import themeContext from "./themeContext";

function ThemedButton(props) {
    const theme = useContext(themeContext);
    return <>
        {/* <button style={{backgroundColor:theme.background,color:theme.foreground}}>Themed Button</button> */}
        {
            theme.arr.map(n => <button  style={{backgroundColor:theme.background,color:theme.foreground}}>{ n}</button>)
        }
        <select   style={{backgroundColor:theme.background,color:theme.foreground}}>
            {
            theme.arr.map(n => <option><button>{ n}</button></option>)
        }
        </select>
    </>
}

export default ThemedButton;