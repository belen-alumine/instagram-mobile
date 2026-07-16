import { Redirect, Tabs, useRouter } from 'expo-router';
import { Icons } from '../../../src/components/Icons.jsx';
import { useSession } from "../../../src/contexts/sessionContext.jsx";
import UserAvatar from '../../../src/components/UserAvatar.jsx';

export default function layoutScreen() {
  const { user, loadingUser } = useSession();
  const router = useRouter();

  if (loadingUser) return null;
  if (!user) return <Redirect href="/(notuser)/LoginScreen" />;

  return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: "black",
                tabBarInactiveTintColor: "#a3a3a3",
            }}
        >
            <Tabs.Screen
                name="Home"
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icons.HomeFill name="home-fill" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="Search"
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icons.Search name="search" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="AddPostDummy"
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icons.AddBox name="plus-square-o" size={size} color={color} />
                    ),
                }}
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault();
                        router.push("/posts/AddPost");
                    },
                }}
            />

            <Tabs.Screen
                name="Profile"
                options={{
                    tabBarIcon: () => <UserAvatar user = {user} avatarSize = {35}/>
                }}
            />
        </Tabs>
    )
}