import { HEADER } from "../../constants.js";
import { User } from '@unq-ui/instagram-model-js/src/Model/User.js';
import { registerSchema } from "../Utils/schemasValidator.js";
import { getPosts } from "../Utils/helperPosts.js";
import { getSimpleFollowers } from "../Utils/helperUsers.js";
import { loginSchema } from "../Utils/schemasValidator.js";

class AuthController {
  constructor(userService, tokenController) {
    this.userService = userService;
    this.tokenController = tokenController;
  }

  login = (req, res) => {  
    try {
      loginSchema.validateSync(req.body);

      const { email, password } = req.body;
      const user = this.userService.login(email, password);
      const token = this.tokenController.generateToken(user.id);
      
      res.header(HEADER, token)
        .json({ id: user.id, 
          email: user.email, 
          name: user.name, 
          image: user.image, 
          followers: getSimpleFollowers(user),
          post: getPosts(user.id, this.userService)
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
  };

  register = (req, res) => {
    try {      
      registerSchema.validateSync(req.body);

      const { name, email, password, image } = req.body;
      const id = this.userService.generateUserId();
      const newUser = new User(id, name, email, password, image, []);
      
      this.userService.register(newUser);

      const token = this.tokenController.generateToken(id);

      res
        .header(HEADER, token)
        .json({ 
          id: newUser.id, 
          email: newUser.email, 
          name: newUser.name, 
          image: newUser.image, 
          followers: newUser.followers, 
          post: [] 
        });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

export default AuthController;