const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    const role = "staff";

    const userExists = await User.findOne({ email });
    if (userExists)
        return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role
    });

    const { password: _, ...userData } = user._doc;
    res.json(userData);
};

exports.login = async (req, res) => {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });
    if (!user)
        return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });

    // NEW: role verification
    if (user.role !== role)
        return res.status(403).json({ message: "Wrong login portal for this user" });

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    const userData = user.toObject();
    delete userData.password;

    res.json({ token, user: userData });
};

// GET ALL STAFF (ADMIN ONLY)
exports.getStaffUsers = async (req, res) => {
    try {
        const users = await User.find({ role: "staff" }).select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE STAFF (ADMIN ONLY)
exports.deleteStaffUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user)
            return res.status(404).json({ message: "User not found" });

        // safety: prevent deleting admin
        if (user.role === "admin")
            return res.status(403).json({ message: "Admin account cannot be deleted" });

        await user.deleteOne();

        res.json({ message: "Staff deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
