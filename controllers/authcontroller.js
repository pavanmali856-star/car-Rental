import authiservice from '../services/authservice.js';

export const registerUser = async (req, res) => {
  try {
    const user = req.body;
    const result = await authiservice.registerUser(user);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authiservice.login(email, password);
    return res.status(result.status || 200).json({ message: result.message });
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};