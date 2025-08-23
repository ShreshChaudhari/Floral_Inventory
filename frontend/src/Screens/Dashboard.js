import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const Dashboard = ({ products }) => {
  console.log(products, 'products recv dashboard')
  const totalProducts = products.length
  const totalInventoryValue = products.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  )
  const averageProductPrice =
    totalProducts > 0 ? (totalInventoryValue / totalProducts).toFixed(2) : 0

  //   const outOfStockProducts = products.filter(
  //     (product) => product.quantity === 0
  //   )

  const outOfStockCount = products.reduce(
    (acc, product) => acc + (parseInt(product.quantity) === 0 ? 1 : 0),
    0
  )

  const totalQuantity = products.reduce(
    (acc, product) => acc + parseInt(product.quantity),
    0
  )

  //   const outOfStockProducts = products.filter(
  //     (product) => product.quantity === 0
  //   )
  //   const outOfStockCount = outOfStockProducts.length

  //   console.log(outOfStockProducts, 'outofstock')
  return (
    <Container>
      <Row>
        <Col>
          <Card>
            <Card.Header style={{ fontWeight: 'bold' }}>
              Total Products
            </Card.Header>
            <Card.Body>
              <h1>{totalProducts}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card>
            <Card.Header style={{ fontWeight: 'bold' }}>
              Total Inventory Value
            </Card.Header>
            <Card.Body>
              <h1>${totalInventoryValue.toFixed(2)}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card>
            <Card.Header style={{ fontWeight: 'bold' }}>
              Average Product Price
            </Card.Header>
            <Card.Body>
              <h1>${averageProductPrice}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card>
            <Card.Header style={{ fontWeight: 'bold' }}>
              Total Quantity
            </Card.Header>
            <Card.Body>
              <h1>{totalQuantity}</h1>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card>
            <Card.Header style={{ fontWeight: 'bold' }}>
              Out of Stock Products
            </Card.Header>
            <Card.Body>
              <h1>{outOfStockCount}</h1>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Dashboard
