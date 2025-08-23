import React, { useState } from 'react'
import { Form, Button, Container, Modal, Row, Col } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const baseURL = 'http://localhost:5000/api/products/'

function AddProductPage() {
  const [post, setPost] = useState(null)
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [sku, setSKU] = useState('')
  const [category, setCategory] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [show, setShowModal] = useState(false)
  const [image, setImage] = useState(null)
  const token = sessionStorage.getItem('token')

  const handleClose = () => {
    setShowModal(false)
    //window.location.href = '/products'
    navigate('/products', { state: { token } })
  }

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0]
    setImage(selectedImage)
    console.log(selectedImage, 'image selected')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setShowModal(true)
    // Make API call to add product to backend database
    axios
      .post(
        baseURL,
        {
          name,
          sku,
          category,
          quantity,
          price,
          description,
          image,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        setPost(response.data)
        console.log(response.data, 'Product added')
      })
  }

  return (
    <Container className='mt-4'>
      <h2>Add a Product</h2>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Form.Group controlId='formBasicName'>
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type='text'
              placeholder='Enter Product Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
        </Row>
        <Row>
          <Col>
            <Form.Group controlId='formBasicSKU'>
              <Form.Label>SKU</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter Stock Keeping Unit'
                value={sku}
                onChange={(e) => setSKU(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId='formBasicCategory'>
              <Form.Label>Category</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter Category Name'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group controlId='formBasicQuantity'>
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type='number'
                placeholder='Enter Quantity'
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId='formBasicPrice'>
              <Form.Label>Price</Form.Label>
              <Form.Control
                type='number'
                placeholder='Enter Price'
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Form.Group controlId='formBasicDescription'>
            <Form.Label>Description</Form.Label>
            <Form.Control
              type='text'
              placeholder='Enter Description of the Product'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
        </Row>
        <Row>
          <Form.Label>Select Product Image:</Form.Label>
          <input
            type='file'
            onChange={handleImageChange}
          />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt='Selected product image'
              className='img-thumbnail mt-3'
              style={{ maxWidth: '200px' }}
            />
          )}
          <br />
          <br></br>
        </Row>
        <Button type='submit'>Add Product</Button>
      </Form>
      {show && (
        <Modal
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Product added</Modal.Title>
          </Modal.Header>
          <Modal.Body>New Product added Successfully!</Modal.Body>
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

export default AddProductPage
