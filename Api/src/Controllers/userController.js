import {getSimpleUserPost, validateDiffUsers} from "../Utils/helperUsers.js";

class UserController {
    constructor(igSystem) {
        this.igSystem = igSystem;
    }

    getCurrentUser = (req, res) => {
        const user = req.user;
        const timeline = this.igSystem.timeline(user.id);
        try {
            res.status(200).send( getSimpleUserPost(user, timeline));
        } catch (err) {
            res.status(404).send({ error: 'User or timeline not found' });
        }
    }

    getUser = (req, res) => {
        const userId = req.params.userId;
        try {
            const user = this.igSystem.getUser(userId);
            if (!user) {
                return res.status(400).send({ error: 'User not found' });
            }
            const userProfile = this.igSystem.getPostByUserId(userId);
            res.json(getSimpleUserPost(user, userProfile));
        } catch (error) {
            res.status(404).send({error: 'User not found.'});
        }
    }

    followUser = (req, res) => {
        const userId = req.params.userId;
        const userLogged = req.user;
        try {
            if (validateDiffUsers(userId, userLogged.id)){
                return res.status(400).send({ error: 'You cannot follow yourself.' });
            } 
            const posts = this.igSystem.getPostByUserId(userId);
            const newUserFollow = this.igSystem.updateFollower(userLogged.id, userId);
            res.json(getSimpleUserPost(newUserFollow, posts));
        } catch (error) {
            res.status(404).send({ error: 'User not found' });
        }
    }
}

export default UserController;