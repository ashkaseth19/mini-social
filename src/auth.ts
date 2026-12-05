import AsyncStorage from '@react-native-async-storage/async-storage';

// DEMO ONLY: accounts and passwords are saved as plain text on this device.
// A real app must use a service such as AWS Amplify or Firebase Authentication.
const ACCOUNTS = 'accounts';
const SESSION = 'session';

async function getAccounts(): Promise<Record<string, string>> {
  const saved = await AsyncStorage.getItem(ACCOUNTS);
  return { demo: 'demo123', ...(saved ? JSON.parse(saved) : {}) };
}

export async function signUp(username: string, password: string) {
  const accounts = await getAccounts();
  if (Object.prototype.hasOwnProperty.call(accounts, username)) throw new Error('That username is taken.');
  await AsyncStorage.setItem(ACCOUNTS, JSON.stringify({ ...accounts, [username]: password }));
  await AsyncStorage.setItem(SESSION, username);
}

export async function logIn(username: string, password: string) {
  const accounts = await getAccounts();
  if (accounts[username] !== password) throw new Error('Wrong username or password.');
  await AsyncStorage.setItem(SESSION, username);
}

export const loadSession = () => AsyncStorage.getItem(SESSION);
export const logOut = () => AsyncStorage.removeItem(SESSION);
