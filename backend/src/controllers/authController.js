const UserModel = require('../models/userModel');
const { hashPassword, comparePassword, generateToken } = require('../config/auth');

class AuthController {
    static async register(req, res) {
        try {
            const { name, email, password, role } = req.body;
            
            if (!name || !email || !password) {
                return res.status(400).json({
                    success: false,
                    error: 'Name, email and password are required'
                });
            }

            const existingUser = await UserModel.getUserByEmail(email);
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    error: 'User already exists'
                });
            }

            const hashedPassword = await hashPassword(password);
            
            const userId = await UserModel.createUser(
                name,
                email,
                hashedPassword,
                role || 'student'
            );

            const token = generateToken(userId, email, role || 'student');

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: {
                    id: userId,
                    name,
                    email,
                    role: role || 'student',
                    token
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async login(req, res) {
        try {
            const { email, password } = req.body;
            
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    error: 'Email and password are required'
                });
            }

            const user = await UserModel.getUserByEmail(email);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    error: 'Invalid credentials'
                });
            }

            const isValid = await comparePassword(password, user.password);
            if (!isValid) {
                return res.status(401).json({
                    success: false,
                    error: 'Invalid credentials'
                });
            }

            const token = generateToken(user.id, user.email, user.role);

            res.status(200).json({
                success: true,
                message: 'Login successful',
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getCurrentUser(req, res) {
        try {
            const user = await UserModel.getUserById(req.user.userId);
            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: 'User not found'
                });
            }

            const stats = await UserModel.getUserStats(req.user.userId);

            res.status(200).json({
                success: true,
                data: {
                    ...user,
                    stats
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getAllUsers(req, res) {
        try {
            const users = await UserModel.getAllUsers();
            res.status(200).json({
                success: true,
                data: users,
                count: users.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = AuthController;