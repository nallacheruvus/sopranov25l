import { Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import DomTester from './DomTester'
import MainComp from './MainComp'
import PageComp from './PageComp'
import themeContext from './themeContext'
import theme from './theme'
import LogContApp from './LogContApp'
import Container from './Container'
import Header from './Header'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Projects from './Projects'
import MyComponent from './ComposedComp'
// import './App.css'
import Banner from './assets/Banner.jpg'
import VehComp from './VehComp'
import ButtonUsage from './OneComp'
function App() {
  return (
    <>
      {/* <VehComp /> */}
      <br />
      <ButtonUsage />
    </>
  )
}

const newLocal = <Suspense fallback={"Loading Please Wait....."}>
  <MainComp />
</Suspense>

function ShowRoutes() {
  return <>
    <img src={Banner} />
    <center>
      <table border="1">
        <tr><td><Link to="/home">Home</Link></td>
          <td><Link to="/about">About</Link></td>
          <td> <Link to="/contact">Contact</Link></td>
          <td><Link to="/proj">Projects</Link></td></tr>
      </table></center>
    <Routes>
      <Route Component={Home} path='/home' />
      <Route Component={About} path='/about' />
      <Route Component={Contact} path='/contact' />
      <Route Component={Projects} path='/proj' />
    </Routes>
    <MyComponent />
  </>
}

function myFun() {
  return <Header />
}

function LifeCycleMethA() {
  return <Container />
}

function ContextClassSamp() {
  return <LogContApp />
}

function MyFunTheme() {
  return <themeContext.Provider value={theme.dark}>
    <PageComp />
  </themeContext.Provider>
}

function InPlace(props) {
  return <h1>Loading......</h1>
}

export default App
