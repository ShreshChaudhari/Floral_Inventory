import React, { useState, useEffect } from 'react'
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Container,
  Row,
  Col,
  Image,
  Button,
  Modal,
  Form,
  Alert,
} from 'react-bootstrap'
import axios from 'axios'
//import products from '../Screens/ProductsList'

const ProductDetails = () => {
  // let locationProps = useLocation()
  const { id } = useParams()
  const navigate = useNavigate()
  const token = sessionStorage.getItem('token')
  const [showForm, setShowForm] = useState(false)
  const [productName, setProductName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [sku, setSKU] = useState('')
  const [category, setCategory] = useState('')
  const [quantity, setQuantity] = useState('')
  const [deleted, setDeleted] = useState(false)
  //const [formData, setFormData] = useState({})
  const [product, setProduct] = useState([])
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setProduct(response.data)
        setProductName(response.data.name)
        setDescription(response.data.description)
        setPrice(response.data.price)
        setSKU(response.data.sku)
        setCategory(response.data.category)
        setQuantity(response.data.quantity)
        //setFormData(response.data)

        console.log(product, 'Product details')
      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  const toggleForm = () => {
    setShowForm(false)
    //window.location.href = '/products'
  }

  const onEditClick = (event) => {
    setShowForm(true)
  }

  function deleteProduct(productId) {
    axios
      .delete(`http://localhost:5000/api/products/${productId}`, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log('Product deleted successfully')
        setDeleted(true)
        setTimeout(() => {
          navigate('/products', { state: { token } })
        }, 1000) // wait for 3 seconds before redirecting
      })

      .catch((error) => {
        console.error('Error deleting product:', error)
        // TODO: show error message to user
      })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // setFormData(product)
    console.log(product, 'Form data before')
    axios
      .patch(
        `http://localhost:5000/api/products/${id}`,
        {
          name: productName,
          description: description,
          price: price,
          sku: sku,
          category: category,
          quantity: quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        console.log(response, 'patch prod')
        // update the product details with the new data
        setProduct(response.data)
        // hide the pop-up form
        setShowForm(false)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  return product.length === 0 ? null : (
    <Container>
      <Row>
        <Col>
          <h1 className='text-center'>Product details</h1>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          {/* <Image src={product.image} fluid /> */}
          <img
            src='https://images.unsplash.com/photo-1537583370414-a155cb222ed6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=304&q=80'
            class='img-fluid'
          />
        </Col>
        <Col md={6}>
          <h2>{product.name}</h2>
          <p>Description: {product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Stock Keeping Unit: {product.sku}</p>
          <p>Category: {product.category}</p>
          <p>Quantity: {product.quantity}</p>
          <div>
            <Button
              variant='primary'
              className='mx-2'
              onClick={onEditClick}
            >
              Edit
            </Button>
            <Button
              variant='secondary'
              className='mx-2'
              onClick={() => deleteProduct(product._id)}
            >
              Delete
            </Button>
            {deleted && (
              <Alert variant='success'>Product deleted successfully</Alert>
            )}
          </div>
        </Col>
      </Row>
      {/* <Button onClick={toggleForm}>Edit Product Details</Button> */}
      {showForm && (
        <Modal
          show={showForm}
          onHide={toggleForm}
        >
          <Modal.Header closeButton>
            <Modal.Title>Edit Product Details</Modal.Title>
          </Modal.Header>
          {product && (
            <Modal.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group controlId='name'>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type='text'
                    name='name'
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId='description'>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    type='text'
                    name='description'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId='price'>
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type='number'
                    name='price'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId='sku'>
                  <Form.Label>SKU</Form.Label>
                  <Form.Control
                    type='text'
                    name='sku'
                    value={sku}
                    onChange={(e) => setSKU(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId='category'>
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    type='text'
                    name='category'
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId='quantity'>
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type='text'
                    name='quantity'
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </Form.Group>
                {/* add your other form inputs here */}
              </Form>
            </Modal.Body>
          )}

          <Modal.Footer>
            <Button
              variant='secondary'
              onClick={toggleForm}
            >
              Close
            </Button>
            <Button
              variant='primary'
              type='submit'
              onClick={handleSubmit}
            >
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </Container>
  )
}

export default ProductDetails
