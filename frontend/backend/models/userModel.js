const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

// const addressSchema = new schema({
//   city: String,
//   country: String
// })

const userSchema = mongoose.Schema(  
    {
    name: {
      type: String,
      required: [true, "Enter name please!"],
    },
    email: {
      type: String,
      required: [true, "Enter E-mail  please!"],
      unique: true,
      trim: true,
      match: [
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "Please enter a valid emaial",
      ],
    },
    password: {
      type: String,
      required: [true, "Enter password  please!"],
      minLength: [3, "Mininum Password lenghth allowed is 3 characters"],
    },
    photo: {
      type: String,
      required: [true, "Add photo  please!"],
      default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    phone: {
      type: String,
      default: "+1",
    },
    bio: {
      type: String,
      maxLength: [250, "Character Allowed in bio are 250"],
      default: "bio",
    },
    //address: addressSchema
  },
  {
    timestamps: true,
  }
  );
  
//  en-crypt pass
userSchema.pre("save", async function(next){
  if(!this.isModified("password")){
    return next()
  }

  //hashing 
  const salt = await bcrypt.genSalt(12)
  const hashedPassword = await bcrypt.hash(this.password, salt)
  this.password=hashedPassword
  next()
})
  const User = mongoose.model("User", userSchema);
  module.exports = User; 