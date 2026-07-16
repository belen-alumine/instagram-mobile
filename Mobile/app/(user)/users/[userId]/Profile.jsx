import { useState, useEffect } from 'react';
import { useLocalSearchParams, Stack } from 'expo-router';
import { getUserById, followUser } from '../../../../src/services/apiService.jsx'
import { Profile } from '../../../../src/components/Profile.jsx'
import { useSession } from '../../../../src/contexts/sessionContext.jsx';
import { useToast } from '../../../../src/contexts/toastContext.jsx';

export default function UserProfile() {
  const { showToast } = useToast();
  const { userId } = useLocalSearchParams();
  const { user: loggedUser, refreshUser } = useSession();
  const [profileData, setProfileData] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (!userId) return;

    getUserById(userId)
      .then(data => {
        const follows = loggedUser?.followers?.some(u => String(u?.id ?? u) === String(data.id)) ?? false;

        setProfileData(data);
        setIsFollowing(follows);
      })
      .catch(err => {
        showToast("Error al cargar el perfil");
      });
  }, [userId]);

  const handleFollow = async () => {
    try {
      await followUser(userId);
      setIsFollowing(prev => !prev);
      const freshProfile = await getUserById(userId);
      setProfileData(freshProfile);
      refreshUser().catch(() => {});
    } catch (e) {
      showToast("No se pudo seguir usuario");
    }
  };


  return (
    <>
      <Stack.Screen options={{ title: profileData ? `@${profileData.name}` : '' }} />
      <Profile
        user={profileData}
        onPress={handleFollow}
        isFollowing={isFollowing}
      />
    </>
  );
}