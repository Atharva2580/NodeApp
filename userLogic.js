import UserModel from '../../model/userModel.js';

const userLogin = async (email, password) => {
    try {
        const {email, pass} = req.body;

        const user = await UserModel.findOne({email})

        if(!user){
            return res.json({success : false, message : "user Does Not Exist"})
        }

        if(pass != user.pass){
            return res.json({success : false, message : "passwaord does not match"})
        }
    }
    catch (error) {

    }
}

const userRegister = async (req, res) => {
    try{
        const {name, email, pass, age, address, role} = req.body;

        if(!name || !email || !pass){
            return res.json({success : false , message : "Missing details"});
        }
        if(pass.length < 8){
            return res.json({success : false, message : "Password must be at least 8 characters long"});
        }

        const userData = {
            name,
            email,
            pass,
            age,
            address,
            role,
        }

        const newUser = new UserModel(userData);
        const user = await newUser.save();

        res.json({success : true, data : user});
    }
    catch(error){
        console.log(error);
        res.json({success : false, message : error.message});
    }
}