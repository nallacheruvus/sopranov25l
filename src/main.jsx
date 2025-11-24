import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { createStore } from 'redux'
import reducer from './vehicle.js'
import { Provider } from 'react-redux'

const store = createStore(reducer);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
 </Provider>
  </StrictMode>,
)
