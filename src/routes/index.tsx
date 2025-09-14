import {
    BrowserRouter,
    Route,
    Routes
} from 'react-router-dom'

import { Home } from './../pages/Home'
import { Produtos } from '../pages/Produtos'
import { Usuarios } from '../pages/Usuarios'
import { Sobre } from '../pages/Sobre'

export const Rotas = () => {

    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/produtos/:parametro' element={<Produtos />} />
                <Route
                    path='/usuarios'
                    element={<Usuarios />}
                />
                <Route path='/sobre/:id' element={<Sobre />} />
                <Route path='*' element={<h1>404</h1>} />

            </Routes>
        </BrowserRouter>
    )
}
