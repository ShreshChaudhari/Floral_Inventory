import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'
import axios from 'axios'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [showAlert, setShowAlert] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    let forgotPwdApi = `http://localhost:5000/api/users/forgotpassword`
    // setShowModal(true)
    axios
      .post(forgotPwdApi, {
        email: email,
      })
      .then((response) => {
        // setPost(response.data)
        setShowAlert(true)
        console.log(response.data, 'Forgot pwd')
      })
      .catch((error) => {
        console.log('Error : ' + error)
      })
  }

  return (
    <Container>
      <Row className='justify-content-md-center'>
        <Col md={6}>
          <h3>Forgot Password</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId='formBasicEmail'>
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type='email'
                placeholder='Enter email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Form.Text className='text-muted'>
                We'll send you a link to reset your password.
              </Form.Text>
            </Form.Group>
            <Button
              variant='primary'
              type='submit'
            >
              Reset Password
            </Button>
          </Form>
          {showAlert && (
            <Alert
              variant='success'
              className='mt-3'
            >
              An email with instructions to reset your password has been sent to
              your email address.
            </Alert>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default ForgotPassword
