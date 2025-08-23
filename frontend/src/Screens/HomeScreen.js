import React from 'react'
import Container from 'react-bootstrap/Container'
import { Row, Col } from 'react-bootstrap'

const HomeScreen = () => {
  return (
    <Container>
      <Row>
        <Col>
          <h1>Welcome To Floral Inventory</h1>
        </Col>
      </Row>
      <Row>
        <Col>
          <img
            src='https://images.unsplash.com/photo-1530092285049-1c42085fd395?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80'
            class='img-fluid'
          />
        </Col>
        <Col>
          <p>
            Floral Inventory is a web application designed for retail florists
            or small scale flower based greenhouse companies who are finding
            difficulty in the visibility of inventory in their greenhouse.
            Currently most of the flower producers in Canada use the traditional
            pen and paper-based system to track the inventory in their
            greenhouse. This app will provide a solution for those organizations
            to start using digital solution that will be affordable,
            user-friendly and simple to make sure it will not be complicated for
            them when they move from traditional approach to a web-based
            application.
            <br></br>
            <br></br>
            In this app you will be able to display your list of products, view
            each product details, Add/Edit/Delete products, search products and
            edit quantity for a specific product.
          </p>
        </Col>
      </Row>
    </Container>
  )
}

export default HomeScreen
