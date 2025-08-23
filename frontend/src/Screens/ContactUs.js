import React, { useState } from 'react'
import { Form, Button, Container, Row, Col, Modal } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ContactUs = () => {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [show, setShowModal] = useState(false)
  const token = sessionStorage.getItem('token')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    let contactApi = `http://localhost:5000/api/contactus/contact`
    setShowModal(true)
    axios
      .post(
        contactApi,
        {
          subject: subject,
          message: message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        // setPost(response.data)
        // setEditFlag(true)
        console.log(response.data, 'Contact us')
      })
      .catch((error) => {
        console.log('Error : ' + error)
      })
  }

  const handleClose = () => {
    setShowModal(false)
    navigate('/products', { state: { token } })
  }

  return (
    <Container>
      <Row>
        <Col md={{ span: 6, offset: 3 }}>
          <h2>Contact Us</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId='formBasicName'>
              <Form.Label>Name</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter your name'
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId='formBasicEmail'>
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter Subject of your request'
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId='formBasicMessage'>
              <Form.Label>Message</Form.Label>
              <Form.Control
                as='textarea'
                rows={3}
                placeholder='Enter your message'
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Form.Group>

            <Button
              variant='primary'
              type='submit'
            >
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
      {show && (
        <Modal
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Message sent successfully!</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Thanks for contacting us, our Support team will get back to you
            shortly
          </Modal.Body>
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

export default ContactUs
