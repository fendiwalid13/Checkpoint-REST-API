const express= require('express')
const { AddContact, getAllContacts, getOnecontact, updateContact, deleteContact } = require('../Controllers/Contact')


const contactRouter = express.Router()

contactRouter.post('/addcontact',AddContact)

contactRouter.get('/getAllcontacts',getAllContacts)

contactRouter.get('/getOnecontact/:id',getOnecontact)

contactRouter.put('/updatecontact/:id',updateContact)

contactRouter.delete('/deletecontact/:id',deleteContact)

module.exports= contactRouter