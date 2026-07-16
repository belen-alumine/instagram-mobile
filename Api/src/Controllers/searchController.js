import {searchSchema} from "../Utils/schemasValidator.js";
import {getSimplePosts} from "../Utils/helperPosts.js";
import {getSimpleUsers} from "../Utils/helperUsers.js";

class SearchController {
    constructor (igSystem) {
        this.igSystem = igSystem;
    }

    search = (req, res) => {
        const { query } = req.query;
        try {
            searchSchema.validateSync({query});
            const users = this.igSystem.searchByName(query);
            const posts = this.igSystem.searchByTag(query);
            res.json({
                user: getSimpleUsers(users),
                posts: getSimplePosts(posts)
            })
        } catch (e){
            res.status(400).send(e.message);
        }
    }
}



export default SearchController;