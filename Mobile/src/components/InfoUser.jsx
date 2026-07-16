import { View, Text, StyleSheet } from 'react-native';

export const InfoUser = ({ 
  user, 
  bold = false, 
}) => {
  if (!user) return null;

  return (
    <View style={styles.container}>
      <View style={styles.nameContainer}>
        <Text style={[styles.name, bold && styles.textBold]}>
          {user.name}
        </Text>
      </View>
      
      <View style={styles.statsRow}>
        <Text style={[styles.statText, bold && styles.textBold]}>
          {user.followers?.length || 0} Seguidos
        </Text>
        <Text style={[styles.statText, bold && styles.textBold]}>
          {user.posts?.length || 0} Publicaciones
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff', 
  },
  nameContainer: {
    marginBottom: 6, 
  },
  name: {
    fontSize: 18,
    color: '#333',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16, 
  },
  statText: {
    fontSize: 14,
    color: '#666',
  },
  textBold: {
    fontWeight: 'bold',
  },
  childrenContainer: {
    marginTop: 12,
  }
});
