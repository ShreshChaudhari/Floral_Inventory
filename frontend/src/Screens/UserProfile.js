import React, { useState, useEffect } from 'react'
import { Form, Button, Container, Modal } from 'react-bootstrap'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'

const getUserURL = 'http://localhost:5000/api/users/getuser/'
// const postUserURL = 'http://localhost:5000/api/users/updateuser/'

const UserProfileEdit = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const token = sessionStorage.getItem('token')
  const [editFlag, setEditFlag] = useState(true)
  const [show, setShowModal] = useState(false)
  const navigate = useNavigate()

  // let locationProps = useLocation()
  if ('http://localhost:5000/api/users/loggedin/') {
    console.log('true')
  }

  const [post, setPost] = useState(null)
  useEffect(() => {
    axios
      .get(getUserURL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log(response.data)
        setPost(response.data)
        setEmail(response.data.email)
        setUsername(response.data.name)
        setPhone(response.data.phone)
        setAddress(response.data.bio)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  const handleClose = () => {
    setShowModal(false)
    navigate('/profile', { state: { token } })
  }
  const handleShow = () => setShowModal(true)

  // useEffect(() => {
  //   if (editFlag === false) {
  //     setUsername('')
  //   }
  // }, [editFlag])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    setEditFlag(false)
    // setShowModal(true)
  }

  const onSaveClick = (e) => {
    let updateApi = `http://localhost:5000/api/users/updateuser/`
    setShowModal(true)
    axios
      .patch(
        updateApi,
        {
          email: email,
          name: username,
          phone: phone,
          bio: address,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data)
        setEditFlag(true)
        console.log(response.data, 'User details updated')
      })
      .catch((error) => {
        console.log('Error : ' + error)
      })
  }

  return (
    <Container>
      <h2>User Profile</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formUsername'>
          <Form.Label>Username</Form.Label>
          <Form.Control
            type='text'
            value={username}
            disabled={editFlag}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId='formEmail'>
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type='email'
            value={email}
            disabled={editFlag}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId='formBasicPhone'>
          <Form.Label>Phone Number</Form.Label>
          <Form.Control
            type='text'
            value={phone}
            disabled={editFlag}
            onChange={(event) => setPhone(event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId='formAddress'>
          <Form.Label>Address</Form.Label>
          <Form.Control
            type='text'
            value={address}
            disabled={editFlag}
            onChange={(e) => setAddress(e.target.value)}
          />
        </Form.Group>

        <p>
          <Link to='/changePassword'>Change Password</Link>
          {/* <a href={'register'}> Register</a>{' '} */}
        </p>
        <br></br>
        {editFlag === true ? (
          <Button
            variant='primary'
            type='submit'
          >
            Edit
          </Button>
        ) : (
          <Button
            variant='primary'
            type='submit'
            onClick={onSaveClick}
          >
            Save
          </Button>
        )}
      </Form>

      {show && (
        <Modal
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Profile Updated</Modal.Title>
          </Modal.Header>
          <Modal.Body>Your Pofile details updated Successfully!</Modal.Body>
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

export default UserProfileEdit
