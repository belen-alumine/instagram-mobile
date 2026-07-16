import jwt from 'jsonwebtoken';

import {JWT_SECRET} from '../../constants.js';

class TokenController {
    constructor(service) {
        this.service = service;
    }

    generateToken = (userId) => jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' });

    validateToken = (token) => jwt.verify(token, JWT_SECRET);

    checkAuth = (role) => (req, res, next) => {
        if (role === 'public') return next();
        
        if (role === 'private') {
            const authHeader = req.headers.authorization;
            if (!authHeader) return res.status(401).json({ error: 'Authorization header is required' });
        
            try {
                const token = authHeader.includes(' ') ? authHeader.split(' ')[1] : authHeader;
                const decoded = this.validateToken(token);
                
                const user = this.service.getUser(decoded.userId);
                if (!user) return res.status(401).json({ error: 'User not found' });
                
                req.user = user;
                next();
            } catch (error) {
                res.status(401).json({ error: 'Invalid token' });
            }
        }
    }
}

export default TokenController;