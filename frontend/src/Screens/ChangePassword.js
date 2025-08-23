import { useState } from 'react'
import { Form, Button, Container, Modal } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const token = sessionStorage.getItem('token')
  const [show, setShowModal] = useState(false)
  const navigate = useNavigate()

  const handleClose = () => {
    setShowModal(false)
    navigate('/profile', { state: { token } })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    let changepwdApi = `http://localhost:5000/api/users/changepassword`
    axios
      .patch(
        changepwdApi,
        {
          oldpassword: currentPassword,
          password: newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        console.log(response.data)

        setErrorMessage('')
        setCurrentPassword('')
        setNewPassword('')
        setShowModal(true)
      })
      .catch((error) => {
        console.error(error.response.data)
        setErrorMessage(error.response.data.message)
      })
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='currentPassword'>
          <Form.Label>Current Password</Form.Label>
          <Form.Control
            type='password'
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId='newPassword'>
          <Form.Label>New Password</Form.Label>
          <Form.Control
            type='password'
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </Form.Group>

        {errorMessage && <div className='error-message'>{errorMessage}</div>}

        <Button
          variant='primary'
          type='submit'
        >
          Change Password
        </Button>
      </Form>

      {show && (
        <Modal
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Password Changed</Modal.Title>
          </Modal.Header>
          <Modal.Body>Your password changed Successfully!</Modal.Body>
          <Modal.Footer>
            <Button
              variant='secondary'
              onClick={handleClose}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Container>
  )
}

export default ChangePassword
