import { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../store/auth-context';

function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const authCtx = useContext(AuthContext);

  function loginHandler() {
    // Mock login - in a real app, this would call an API
    if (username && password) {
      authCtx.authenticate('mock-token', {
        userId: '1',
        shortName: username,
        userRole: 'user',
        pictureUrl: null
      });
    } else {
      Alert.alert('Invalid input', 'Please enter username and password');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow Login</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <View style={styles.buttonContainer}>
        <Button title="Login" onPress={loginHandler} />
      </View>
      <Text style={styles.demoText}>
        Demo: Enter any username and password
      </Text>
    </View>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonContainer: {
    marginTop: 8,
    marginBottom: 16,
  },
  demoText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginTop: 16,
  },
});