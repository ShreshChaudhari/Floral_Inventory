import React, { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal'

function RegistrationSuccessful() {
  const [show, setShowModal] = useState(false)
  const handleClose = () => setShowModal(false)
  const handleShow = () => setShowModal(true)

  const handleLogin = () => {
    //     setShowModal(false)
    window.location.href = '/login'
  }

  return (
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
  )
}

export default RegistrationSuccessful
