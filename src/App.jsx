import {  Outlet } from "react-router-dom"
import NavBar from "./components/NavBar"
import Footer from "./components/Footer"


function App() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">
        <Outlet />
      </main>
     
      <Footer/>
    </>
  )
}

export default App