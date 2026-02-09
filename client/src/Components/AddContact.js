import { useState } from 'react';
import {useDispatch} from 'react-redux'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { addContact } from '../Redux/Actions';
import {useNavigate} from 'react-router-dom'

const AddContact = () => {
  const [email, setEmail]= useState('')
  const [name, setName]=useState('')
  const [age,setAge]=useState(0)
   
   const dispatch = useDispatch()
   const navigate = useNavigate()
  return (
     <Form >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Enter email" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Age</Form.Label>
        <Form.Control onChange={(e)=> setAge(e.target.value)} type="Number" placeholder="Enter age" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Name</Form.Label>
        <Form.Control onChange={(e)=> setName(e.target.value)} type="text" placeholder="Name" />
      </Form.Group>
      <Button onClick={(e)=> {e.preventDefault();dispatch(addContact({name,age,email}, navigate))}} variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default AddContact
