import { View, Text, StyleSheet } from 'react-native';
import formatDate from '../utils/dateHelper.jsx'

const InfoPostHeader = ({ name, date }) => {

    return (
        <View>
            <Text style={styles.postUser}>{name}</Text>
            <Text style={styles.postDate}>{formatDate(date)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    postUser: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    postDate: {
        marginTop: 4,
        fontSize: 12,
        color: '#888',
    },
});

export default InfoPostHeader;