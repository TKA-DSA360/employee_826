import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Welcome from './pages/Welcome'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Welcome/>}></Route>
        <Route path='/register' element={<Register/>}></Route>

        <Route path='/login' element={<Login/>}></Route>

      </Routes>
    </>
  )
}

export default App
