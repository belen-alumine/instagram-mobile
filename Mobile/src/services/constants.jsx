import Constants from 'expo-constants';
import axios from 'axios';

const PORT = '7070';
const hostUri = Constants.expoConfig?.hostUri;
const IP = hostUri ? hostUri.split(':')[0] : '192.168.100.3'; 

export const api = axios.create({
    baseURL: `http://${IP}:${PORT}`,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});
