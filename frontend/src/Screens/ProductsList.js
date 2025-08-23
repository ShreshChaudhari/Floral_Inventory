import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom'
import Container from 'react-bootstrap/Container'
import axios from 'axios'
import ListOfproducts from './Listofproducts'
import Dashboard from './Dashboard'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const baseURL = 'http://localhost:5000/api/products'

function ProductsList(props) {
  const [post, setPost] = useState([])
  const tokenSession = sessionStorage.getItem('token')
  const [productsData, setProductsData] = useState('')
  let locationProps = useLocation()
  // const params = useParams()

  //   http://localhost:5000/api/productshttp://localhost:5000/api/productshttp://localhost:5000/api/products

  useEffect(() => {
    console.log('fetching.....')

    fetchProducts()
  }, [])
  // }, [locationProps?.state?.token])
  console.log(locationProps, post, 'products page ggfgfgfgf')

  const fetchProducts = async () => {
    axios
      .get(baseURL, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          //Authorization: `Bearer ${locationProps?.state?.token}`,
          Authorization: `Bearer ${tokenSession}`,
        },
      })
      .then((response) => {
        let copy = [...response.data]
        let data = copy.map((product) => {
          return { ...product, reminder: false }
        })
        setPost(data)
        sessionStorage.setItem('productsList', data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  const onEdit = (id) => {
    setPost(
      post.map((task) =>
        task._id === id ? { ...task, reminder: !task.reminder } : task
      )
    )
  }
  const onDelete = (id) => {
    let deleteApi = `http://localhost:5000/api/products/${id}`
    axios
      .delete(deleteApi, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${tokenSession}`,
        },
      })
      .then((response) => {
        console.log('delete fz', id)
        setPost(post.filter((task) => task.id !== id))
        fetchProducts()
      })
  }
  const updateProduct = (product) => {
    // let headers = {
    //   'Content-Type': 'application/json',
    //   Accept: 'application/json',
    //   Authorization: `Bearer ${locationProps?.state?.token}`,
    // }
    let updateApi = `http://localhost:5000/api/products/${product._id}`
    axios
      .patch(
        updateApi,
        {
          quantity: product?.quantity,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${tokenSession}`,
          },
        }
      )
      .then((response) => {
        console.log(response, 'update product')
        onEdit(product._id)
      })
  }
  const OnUpdateId = (id, value) => {
    console.log(id, value, post, 'fdgfhgdfhgdfh')
    setPost(
      post.map((task) =>
        task._id === id ? { ...task, quantity: value } : task
      )
    )
  }
  return post.length === 0 ? null : (
    <div>
      <Dashboard products={post} />
      <ListOfproducts
        products={post}
        onEdit={onEdit}
        onDelete={onDelete}
        OnUpdateId={OnUpdateId}
        updateProduct={updateProduct}
      />
      {/* <Router>
        <Routes>
          <Route path='/dashboard'>
            <Dashboard products={post} />
          </Route>
        </Routes>
      </Router> */}
    </div>
  )
}

export default ProductsList
