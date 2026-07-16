import { useState, useCallback } from 'react';
import { useSession } from '../../../src/contexts/sessionContext.jsx';
import { useToast } from '../../../src/contexts/toastContext.jsx';
import { profileUser } from '../../../src/services/apiService.jsx'
import { Profile } from '../../../src/components/Profile.jsx'
import { useFocusEffect } from 'expo-router';

export default function profile() {
  const { logout, user: sessionUser } = useSession();
  const [profileData, setProfileData] = useState(null);
  const { showToast } = useToast();

   useFocusEffect(
    useCallback(() => {
      if (!sessionUser?.id) return;
      profileUser(sessionUser.id)
        .then(setProfileData)
        .catch(() => showToast("Error al cargar el perfil"));
    }, [sessionUser?.id])
  );

  const handleLogout = async (actionType) => {
    if (actionType === "logout") {
      try {
        await logout();
      } catch (err) {
        showToast("No se pudo cerrar sesión");
      }
    }
  }

  return (
    <Profile
      user={profileData}
      onPress={handleLogout}
    />
  );
}
