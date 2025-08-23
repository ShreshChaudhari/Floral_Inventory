import React, { useContext, useEffect } from 'react'
import Header from './components/Header'
import { Container } from 'react-bootstrap'
import Footer from './components/Footer'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import HomeScreen from './Screens/HomeScreen'
import LoginPage from './Screens/LoginPage'
import RegisterPage from './Screens/RegisterPage'
import ProductsList from './Screens/ProductsList'
import UserProfile from './Screens/UserProfile'
import AddProductPage from './Screens/AddProductPage'
import ProductDetails from './Screens/ProductDetails'
import { useState } from 'react'
import ChangePassword from './Screens/ChangePassword'
import Dashboard from './Screens/Dashboard'
import ContactUs from './Screens/ContactUs'
import ForgotPassword from './Screens/ForgotPassword'
import ResetPasswordPage from './Screens/ResetPasswordPage'

export const UserAuthContext = React.createContext({
  isUserLoggedIn: false,
  login: () => {},
  logout: () => {},
})
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  useEffect(() => {
    function validateToken() {
      const token = sessionStorage.getItem('token')
      setIsLoggedIn(token ? true : false)
    }
    validateToken()
  }, [])
  const authContextValue = {
    isUserLoggedIn: isLoggedIn,
    login: (token) => {
      if (token) {
        sessionStorage.setItem('token', token)
        setIsLoggedIn(true)
      }
    },
    logout: () => {
      sessionStorage.removeItem('token')
      setIsLoggedIn(false)
    },
  }
  return (
    <UserAuthContext.Provider value={authContextValue}>
      <Router>
        <Header />
        <Routes>
          {/* <main className='py-3'>
            <Container>
              
            </Container>
          </main> */}
          <Route
            path='/'
            element={<HomeScreen />}
          />
          <Route
            path='/login'
            element={<LoginPage />}
          />
          <Route
            path='/profile'
            element={<UserProfile />}
          />
          <Route
            path='/register'
            element={<RegisterPage />}
          />
          <Route
            path='/products'
            element={<ProductsList />}
          />
          <Route
            path='/dashboard'
            element={<Dashboard />}
          />
          <Route
            path='/contact'
            element={<ContactUs />}
          />
          <Route
            path='/forgotPassword'
            element={<ForgotPassword />}
          />
          <Route
            path='/resetPassword'
            element={<ResetPasswordPage />}
          />
          <Route
            path='/products/:id'
            element={<ProductDetails />}
          />
          <Route
            path='/addProduct'
            element={<AddProductPage />}
          />
          <Route
            path='/changePassword'
            element={<ChangePassword />}
          />
        </Routes>
        <Footer />
      </Router>
    </UserAuthContext.Provider>
  )
}

export default App
