import React, { useState, useContext } from 'react'
import { Form, Button, Container } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
//import { useHistory } from 'react-router-dom'
import { UserAuthContext } from '../App'
const baseURL = 'http://localhost:5000/api/users/login'

const LoginPage = () => {
  const { login } = useContext(UserAuthContext)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [post, setPost] = useState(null)
  const [token, setToken] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    // Add code here to handle form submission
  }

  const handleForgotPassword = () => {
    navigate('/forgotPassword', { state: { token } })
  }

  function createPost() {
    axios
      .post(baseURL, {
        email: email,
        password: password,
      })
      .then((response) => {
        const { token } = response.data
        setToken(token)
        setPost(response.data)
        console.log(post, 'post')

        login(response.data.token)
        // window.location.href = '/products'
        //sessionStorage.setItem('token', response.data.token)
        // setToken(token)
        navigate('/products', { state: { token } })
        //history.push('/products', { token })
        // navigate.push('/login')
      })
  }

  console.log(post, token, 'Token')
  return (
    <Container className='mt-4'>
      <h2>Login</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formBasicEmail'>
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type='email'
            placeholder='Enter email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Form.Group>

        <Form.Group controlId='formBasicPassword'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Form.Group>
        <br></br>

        <Button
          variant='primary'
          type='submit'
          onClick={createPost}
        >
          Login
        </Button>
        <Button
          variant='link'
          className='float-right'
          onClick={handleForgotPassword}
        >
          Forgot Password?
        </Button>
        <br></br>
        <br></br>
        <p>
          Not registered? <Link to='/register'>Register here</Link>
          {/* <a href={'register'}> Register</a>{' '} */}
        </p>
      </Form>
    </Container>
  )
}

export default LoginPage
