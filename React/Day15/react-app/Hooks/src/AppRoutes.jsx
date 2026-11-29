import React from 'react'
import { Routes,Route } from 'react-router'
import Product from './Components/Product'
import Timer from './Timer'
import LikeButton from './LikeButton'
import Layout from './Layout'

const AppRoutes = () => {
  return (
    <>
        <Routes>
            <Route element={<Layout />} >
                <Route index element={<Product />} />
                <Route path="/timer" element={<Timer />} />
                <Route path='/likes' element={<LikeButton />} />
            </Route>
        </Routes>
    </>
  )
}

export default AppRoutes