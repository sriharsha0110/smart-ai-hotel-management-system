const User = require("../models/User");

exports.register = async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.json({ message: "User Registered" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });
};