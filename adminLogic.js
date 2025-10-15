const adminLogin = (req, res) => {
    resizeBy.send("Admin logged in successfully");
}

const adminRegister = (req, res) => {
    res.send("Admin registered successfully");
}

const adminLogOut = (req, res) => {
    res.send("Admin logged out successfully");
}

export {
    adminLogin,
    adminRegister,
    adminLogOut
}
