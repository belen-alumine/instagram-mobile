import { Octicons, Ionicons, MaterialIcons, Feather, FontAwesome } from "@expo/vector-icons"

export const Icons = {
    Home: (props) => <Octicons name="home" {...props} />,
    HomeFill: (props) => <Octicons name="home-fill" {...props} />,
    Like: (props) => <FontAwesome name="heart-o" {...props} />,
    LikeFill: (props) => <FontAwesome name="heart" {...props} />,
    Comment: (props) => <Octicons name="comment" {...props} />,
    Search: (props) => <Ionicons name="search" {...props} />,
    Logout: (props) => <MaterialIcons name="logout" {...props} />,
    AddPhoto: (props) => <MaterialIcons name="add-a-photo" {...props} />,
    ImageError:(props) => <MaterialIcons name="hide-image" {...props} />,
    AddBox: (props) => <FontAwesome name="plus-square-o" {...props} />,
    Edit: (props) => <Feather name="edit-2" {...props} />,
    Delete: (props) => <Feather name="trash" {...props} />,
}