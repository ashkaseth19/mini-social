import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { logIn, signUp } from './auth';
import { styles } from './styles';
import { colors } from './theme';

export default function AuthScreen({ onDone }: { onDone: (user: string) => void }) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    const name = username.trim().toLowerCase();
    if (name.length < 3 || password.length < 6) {
      setError('Username needs 3+ characters and password 6+.');
      return;
    }
    try {
      await (isSignup ? signUp : logIn)(name, password);
      onDone(name);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    }
  };

  return (
    <View style={styles.center}>
      <Text style={[styles.logo, styles.textCenter, { fontSize: 40 }]}>
        mini<Text style={styles.accent}>social</Text>
      </Text>
      <Text style={[styles.muted, styles.textCenter]}>{isSignup ? 'Create a demo account' : 'Welcome back'}</Text>
      <TextInput placeholderTextColor={colors.muted} style={styles.input} placeholder="Username" autoCapitalize="none" value={username} onChangeText={setUsername} />
      <TextInput placeholderTextColor={colors.muted} style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={submit} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>{isSignup ? 'Sign up' : 'Log in'}</Text>
      </Pressable>
      <Pressable
        onPress={() => {
          setIsSignup(!isSignup);
          setError('');
        }}
      >
        <Text style={[styles.bold, styles.accent, styles.textCenter]}>{isSignup ? 'Have an account? Log in' : 'New here? Sign up'}</Text>
      </Pressable>
      <Text style={[styles.muted, styles.textCenter]}>Demo login: demo / demo123. Don't use a real password.</Text>
    </View>
  );
}
