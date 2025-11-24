import React from "react";
import theme from "./theme";

const themeContext = React.createContext(theme.light);
export default themeContext;