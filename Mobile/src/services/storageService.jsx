import AsyncStorage from "@react-native-async-storage/async-storage"

const setToken = async (token) => await AsyncStorage.setItem('token', token);
const getToken = async () => await AsyncStorage.getItem('token');
const removeToken = async () => await AsyncStorage.removeItem('token');
const setData = async (data) => await AsyncStorage.setItem('userData', JSON.stringify(data));
const removeData = async () => await AsyncStorage.removeItem('userData');   

const storageService = { setToken, getToken, removeToken, setData, /*getData,*/ removeData };

export default storageService;