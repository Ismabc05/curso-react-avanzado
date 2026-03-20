import './estilos/App.css'
import React, { Suspense } from "react"
import { Routes, Route, Link } from 'react-router-dom'
import { Home } from './componentes/Home'
import { About } from './componentes/About'
import { Product } from './componentes/Product'
import { Settings } from './componentes/Settings'
import { Overview } from './componentes/Overview'
import { Dashboard } from './componentes/Dashboard'
import { Perfil } from './componentes/Perfil'
import { ProtectedRoute } from './componentes/ProtectedRoute'
import { Error } from './componentes/Error'

function App() {

  return (
    <div>
      <nav>
      <ul>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        <li><Link to="/dashboard">DASHBOARD</Link></li>
        <li><Link to="/perfil">PERFIL</Link></li>
      </ul>        
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/product/:id' element={<Product/>}/>
        <Route path='/dashboard/*' element={<Dashboard/>}>
          <Route path='overview' element={<Overview/>}/>
          <Route path='settings' element={
            <Suspense fallback={<div>Cargando...</div>}>
              <Settings/>
            </Suspense>
            }/>
          </Route>
        <Route path='/perfil' element={
            <ProtectedRoute isAuthenticated={true}>
              <Perfil/>
            </ProtectedRoute>
            }/>
        <Route path='*' element={<Error/>}/>
      </Routes>

    </div>
  )
}

export default App
