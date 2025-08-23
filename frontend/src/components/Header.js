import React, { useState, useContext } from 'react'
import { Navbar, Nav, Container } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { UserAuthContext } from '../App'
import { LinkContainer } from 'react-router-bootstrap'

const Header = () => {
  const navigate = useNavigate()
  //const [loggedIn, setLoggedIn] = useState(false)
  //const token = sessionStorage.getItem('token')

  const { isUserLoggedIn, logout, login } = useContext(UserAuthContext)

  function handleLogin() {
    // if ('http://localhost:5000/api/users/loggedin/') {
    // if (token) {
    //   console.log('true')
    //   setLoggedIn(true)
    // } else {
    //   setLoggedIn(false)
    // }
    console.log('Asdasdasd')
  }

  function handleLogout() {
    console.log('false')
    sessionStorage.removeItem('token')
    // setLoggedIn(false)
  }

  return (
    <header>
      <Navbar
        bg='dark'
        variant='dark'
        expand='lg'
        collapseOnSelect
      >
        <Container>
          {/* <Navbar.Brand href='/'>Floral Inventory</Navbar.Brand> */}
          <LinkContainer to='/'>
            <Navbar.Brand>Floral Inventory</Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse id='basic-navbar-nav'>
            <Nav className='ms-auto'>
              {isUserLoggedIn ? (
                <>
                  <LinkContainer to='/products'>
                    <Nav.Link>
                      <i className='fas fa-user'></i> Products
                    </Nav.Link>
                  </LinkContainer>
                  {/* <LinkContainer to='/dashboard'>
                    <Nav.Link>
                      <i className='fas fa-user'></i> Dashboard
                    </Nav.Link>
                  </LinkContainer> */}
                  <LinkContainer to='/profile'>
                    <Nav.Link>
                      <i className='fas fa-user'></i> Profile
                    </Nav.Link>
                  </LinkContainer>
                  <LinkContainer to='/contact'>
                    <Nav.Link>
                      <i className='fas fa-user'></i> Contact
                    </Nav.Link>
                  </LinkContainer>
                  <LinkContainer
                    to='/'
                    onClick={logout}
                  >
                    <Nav.Link>
                      <i className='fas fa-user'></i> Log Out
                    </Nav.Link>
                  </LinkContainer>
                </>
              ) : (
                <LinkContainer
                  to='/login'
                  onClick={handleLogin}
                >
                  <Nav.Link>
                    <i className='fas fa-user'></i> Log In
                  </Nav.Link>
                </LinkContainer>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header
