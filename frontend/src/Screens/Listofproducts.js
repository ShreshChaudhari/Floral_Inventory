import Table from 'react-bootstrap/Table'
import Product from './Product'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container } from 'react-bootstrap'

const ListOfproducts = (props) => {
  //const [products, setProducts] = useState([])
  let [searchText, setSearchText] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const navigate = useNavigate()
  const token = sessionStorage.getItem('token')

  const onAddProduct = (e) => {
    navigate('/addProduct', { state: { token } })
  }

  const onChangeOfSearch = (e) => {
    console.log(e.target.value, 'search type')
    setSearchText(e.target.value)
    // let searchProdByName =
    //   'http://localhost:5000/api/products/?name=${e.target.value}'
    const results = props?.products.filter((product) =>
      product.name.toLowerCase().includes(e.target.value.toLowerCase())
    )
    setSearchResults(results)
  }

  console.log(props, 'etrtrt')
  console.log(searchResults, 'search results')
  return (
    <Container className='table-responsive'>
      <h1>List of Products</h1>
      <Form className='d-flex'>
        <Button
          variant='success'
          onClick={onAddProduct}
        >
          Add{' '}
        </Button>{' '}
        <Form.Control
          type='search'
          placeholder='Search Products'
          className='me-2'
          aria-label='Search'
          value={searchText}
          onChange={onChangeOfSearch}
        />
      </Form>
      <Table
        variant='dark'
        striped
      >
        <thead>
          <tr>
            {/* <th>Product Id</th> */}
            <th>Product Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Quantity</th>
            <th></th>
          </tr>
        </thead>
        {searchText === ''
          ? props?.products.map((product) => {
              console.log(props?.products, 'search text value1')
              return (
                <Product
                  product={product}
                  onEdit={props?.onEdit}
                  onDelete={props?.onDelete}
                  OnUpdateId={props?.OnUpdateId}
                  updateProduct={props?.updateProduct}
                />
              )
            })
          : searchResults.map((product) => {
              console.log(searchText, 'search text value2')
              return (
                <Product
                  product={product}
                  onEdit={props?.onEdit}
                  onDelete={props?.onDelete}
                  OnUpdateId={props?.OnUpdateId}
                  updateProduct={props?.updateProduct}
                />
              )
            })}
      </Table>
    </Container>
  )
}

export default ListOfproducts
