const mongoose= require("mongoose")

const ContactSchema= mongoose.Schema(
    {
        name: String,
        age: Number,
        email: {type: String, unique: true, required: true}
    }
)

module.exports= mongoose.model('didi', ContactSchema)