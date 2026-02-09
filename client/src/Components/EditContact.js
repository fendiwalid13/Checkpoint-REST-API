import { useEffect, useState } from 'react';
import {useDispatch, useSelector} from 'react-redux'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import {useNavigate, useParams} from 'react-router-dom'
import { getOneContact, updateContact } from '../Redux/Actions';

const EditContact = () => {
  const {id} = useParams()

  const dispatch = useDispatch()

   useEffect(()=>{
     dispatch(getOneContact(id))
   },[])

   const oneContact =useSelector(state=>state.oneContact)

  const [email, setEmail]= useState(oneContact.email)
  const [name, setName]=useState(oneContact.name)
  const [age,setAge]=useState(oneContact.age)
   
   useEffect(()=>{
     setEmail(oneContact.email)
     setName(oneContact.name)
     setAge(oneContact.age)
   },[oneContact])

   const navigate = useNavigate()
  return (
     <Form >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control value={email} onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Enter email" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Age</Form.Label>
        <Form.Control value={age} onChange={(e)=> setAge(e.target.value)} type="Number" placeholder="Enter age" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Name</Form.Label>
        <Form.Control value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder="Name" />
      </Form.Group>
      <Button onClick={(e)=>{e.preventDefault(); dispatch(updateContact(id,{name,age,email},navigate))}} variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default EditContact
