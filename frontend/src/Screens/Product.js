import { FaTimes, FaEdit, FaCheck, FaTrash } from 'react-icons/fa'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const Product = (props) => {
  console.log(props.product, 'fgfgfgfgfgfggg')
  return props.product.reminder ? (
    <tbody>
      <tr key={props?.product._id}>
        {/* <td>{props?.product._id}</td> */}
        <td>
          {/* <Link to={`/products/${props?.product._id}`}>
            {props?.product.name}
          </Link> */}
          <Link
            to={{
              pathname: `/products/${props?.product._id}`,
            }}
            style={{ color: 'white' }}
          >
            {props?.product.name}
          </Link>
        </td>
        {/* <td>{props?.product.name}</td> */}
        {/* </Link> */}

        <td>${props?.product.price}</td>
        <td>{props?.product.category}</td>
        <td>
          {' '}
          <input
            type='text'
            onChange={(e) =>
              props.OnUpdateId(props?.product._id, e.target.value)
            }
            value={props?.product.quantity}
          />
          <FaCheck onClick={() => props?.updateProduct(props?.product)} />
        </td>
        <td>
          <FaTrash onClick={() => props?.onDelete(props?.product._id)} />
        </td>
      </tr>
    </tbody>
  ) : (
    <tbody>
      <tr>
        {/* <td>{props?.product._id}</td> */}
        <td>
          <Link
            to={`/products/${props?.product._id}`}
            style={{ color: 'white' }}
          >
            {props?.product.name}
          </Link>
        </td>
        <td>S{props?.product.price}</td>
        <td>{props?.product.category}</td>
        <td>
          {props?.product.quantity}{' '}
          <FaEdit
            onClick={() => props?.onEdit(props?.product._id)}
            style={{ marginLeft: '10px' }}
          />
        </td>
        <td>
          <FaTrash onClick={() => props?.onDelete(props?.product._id)} />
        </td>
      </tr>
    </tbody>
  )
}

export default Product
