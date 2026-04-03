import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const User = await UserModel.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({
             id: User._id, 
            }, process.env.JWT_SECRET);

        res.cookie("token", token,{
            secure: true,
            sameSite: 'None'
        });

        res.status(201).json({ 
            message: "User registered successfully", 
            user: {
                _id: User._id,
                name: User.name,
                email: User.email,
                role: User.role,
            },
         });

    } catch (error) {
        console.error("Error in registerUser:", error);
        res.status(500).json({ message: "Server error" });
}};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token,{
            secure: true,
            sameSite: 'None'
        });
        res.json({ 
            message: "Login successful", 
            user: { 
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
         });
    } catch (error) {
        console.error("Error in loginUser:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const logoutUser = (req, res) => {
    res.clearCookie("token", {
        secure: true,
        sameSite: 'None'
    });
    res.json({ message: "Logout successful" });
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const validRoles = ["viewer", "analyst", "admin"];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await UserModel.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = role;
    await user.save();

    res.json({
      message: "Role updated successfully",
      user: {
        id: user._id,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deactivateUser = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isActive = false;
    await user.save();

    res.json({ message: "User deactivated successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find().select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};