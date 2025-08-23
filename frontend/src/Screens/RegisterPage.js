import React, { useState } from 'react'
import { Form, Button, Container, Modal } from 'react-bootstrap'
import axios from 'axios'
import RegistrationSuccessful from '../Modals/RegistrationSuccessful'
import { Link } from 'react-router-dom'
import Alert from 'react-bootstrap/Alert'

const baseURL = 'http://localhost:5000/api/users/register'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [post, setPost] = useState(null)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [show, setShowModal] = useState(false)

  const handleClose = () => setShowModal(false)
  const handleShow = () => setShowModal(true)

  const handleSubmit = (event) => {
    event.preventDefault()
    // Add code here to handle form submission
    setShowModal(true)
    //alert('You are registered Successfully, please login now.')
    //window.location.href = '/login'
  }

  const handleLogin = () => {
    //     setShowModal(false)
    window.location.href = '/login'
  }

  function createPost() {
    axios
      .post(baseURL, {
        name,
        email,
        phone,
        password,
        confirmPassword,
      })
      .then((response) => {
        setPost(response.data)
      })
  }

  console.log(post)

  return (
    <Container className='mt-4'>
      <h2>Register</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formBasicName'>
          <Form.Label>Name</Form.Label>
          <Form.Control
            required
            type='text'
            placeholder='Enter name'
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId='formBasicEmail'>
          <Form.Label>Email address</Form.Label>
          <Form.Control
            required
            type='email'
            placeholder='Enter email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Form.Group>
        {/* confirm type */}
        <Form.Group controlId='formBasicPhone'>
          <Form.Label>Phone Number</Form.Label>
          <Form.Control
            type='number'
            placeholder='Enter Phone Number'
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId='formBasicPassword'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            required
            type='password'
            placeholder='Password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId='formBasicConfirmPassword'>
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            required
            type='password'
            placeholder='Confirm Password'
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </Form.Group>
        <br></br>
        <Button
          variant='primary'
          type='submit'
          onClick={createPost}
        >
          Register
        </Button>
        <br></br>
        <br></br>
        <p>
          Already registered?
          <Link to='/login'>Login here</Link>
        </p>
      </Form>
      {show && (
        <Modal
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Registration Successful</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Woohoo, you're registered Successfully, please login now
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant='secondary'
              onClick={handleClose}
            >
              Close
            </Button>
            <Button
              variant='primary'
              onClick={handleLogin}
            >
              Login
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Container>
  )
}

export default RegisterPage
