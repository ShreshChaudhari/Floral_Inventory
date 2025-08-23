import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import ResetPassword from './ResetPassword'

const ResetPasswordPage = (props) => {
  const [token, setToken] = useState(null)

  useEffect(() => {
    if (window.location.search) {
      const searchParams = new URLSearchParams(window.location.search)
      const token = searchParams.get('token')
      setToken(token)
      console.log(token, 'token rcvd')
    }
  }, [props.location])

  return (
    <Container>
      <Row className='justify-content-md-center'>
        <Col md={6}>
          {token ? (
            <ResetPassword token={token} />
          ) : (
            <p>Invalid reset password link.</p>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default ResetPasswordPage
