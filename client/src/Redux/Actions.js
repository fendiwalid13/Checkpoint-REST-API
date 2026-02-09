import { GETALLCONTACTS, GETONECONTACT } from "./ActionsTypes"
import axios from 'axios'

export const getAllContacts =()=>async(dispatch)=>{
    try {
        const res = await axios.get('/api/contact/getAllcontacts')
        dispatch(
            {
                type: GETALLCONTACTS,
                payload: res.data.contacts
            }
        )
    } catch (error) {
        console.log(error)
    }
}

export const addContact=(newContact,navigate)=>async(dispatch)=>{
   try {
    await axios.post('/api/contact/addcontact',newContact)
    dispatch(getAllContacts())
    navigate('/ContactList')
   } catch (error) {
    console.log(error)
   }
}

export const getOneContact=(id)=>async(dispatch)=>{
    try {
        const res=await axios.get(`/api/contact/getOnecontact/${id}`)
        dispatch(
            {
                type: GETONECONTACT,
                payload: res.data.found
            }
        )
    } catch (error) {
        console.log(error)
    }
}

export const updateContact=(id, modifContact,navigate)=>async(dispatch)=>{
    try {
        await axios.put(`/api/contact/updatecontact/${id}`,modifContact)
        dispatch(getAllContacts())
        navigate('/ContactList')
    } catch (error) {
        console.log(error)
    }
}

export const deleteContact=(id)=>async(dispatch)=>{
   try {
    await axios.delete(`/api/contact/deletecontact/${id}`)
    dispatch(getAllContacts())
   } catch (error) {
    console.log(error)
   }
}