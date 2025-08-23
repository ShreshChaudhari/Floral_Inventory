import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'
import axios from 'axios'

const ResetPassword = (props) => {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showAlert, setShowAlert] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match. Please try again.')
      return
    }

    const token = props?.token
    console.log(token, 'resetp token')
    axios
      .put(`http://localhost:5000/api/users/resetpassword/${token}`, {
        password: password,
      })
      .then((response) => {
        console.log(response.data)
        setShowAlert(true)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  return (
    <Container>
      <Row className='justify-content-md-center'>
        <Col md={6}>
          <h3>Reset Password</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId='formBasicPassword'>
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type='password'
                placeholder='Enter new password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId='formBasicConfirmPassword'>
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type='password'
                placeholder='Confirm new password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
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
              Your password has been reset successfully.
            </Alert>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default ResetPassword
