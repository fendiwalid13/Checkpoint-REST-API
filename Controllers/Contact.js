const Contact = require('../Models/Contact')

exports.AddContact= async(req,res)=>{
    try {
        const found = await Contact.find({email: req.body.email})

        if(found.length != 0){
            return res.status(400).send({msg: "email already taken"})
        }

        if (req.body.age < 18) {
            res.status(400).send({msg: "young"})
        }

        const contacttoadd = new Contact(req.body)

        await contacttoadd.save()

        res.status(200).send({msg: "Contact added", contacttoadd})
    } catch (error) {
        res.status(500).send({msg : "Contact could not be added"})
    }
}

exports.getAllContacts = async(req,res)=>{
    try {
        const contacts= await Contact.find()
        res.status(200).send({msg:"list of Contacts", contacts})
    } catch (error) {
        res.status(500).send({msg : "no Contacts"})
    }
}

exports.getOnecontact = async(req,res)=>{
    try {
        const {id}= req.params
        const found = await Contact.findById(id)

        res.status(200).send({msg:"the Contact is  founded", found})
    } catch (error) {
        res.status(500).send({msg : "no Contact"})
    }
}

exports.updateContact = async(req,res)=>{
    try {
        const {id}= req.params
         await Contact.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send({msg:"the Contact is  edited"})
    } catch (error) {
        res.status(500).send({msg : "Contact could not be edited"})
    }
}

exports.deleteContact = async(req,res)=>{
    try {
        const {id}= req.params
         await Contact.findByIdAndDelete(id)

        res.status(200).send({msg:"the Contact is  deleted"})
    } catch (error) {
        res.status(500).send({msg : "Contact could not be deleted"})
    }
}