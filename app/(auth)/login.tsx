import AppButton from '@/components/ui/AppButton';
import AppInput from '@/components/ui/AppInput';
import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  const handleLogin = () => {
    Alert.alert('Success', 'Login successfull');

    // ✅ Web + Mobile safe navigation
    setTimeout(() => {
      router.replace('/(tabs)');
    }, 100);
  };

  return (
    <View style={styles.container}>
      {/* HEADER TITLE */}
      <Text style={styles.title}>Login Page</Text>

      {/* FORM */}
      <View style={styles.form}>
        <AppInput placeholder="Email / Mobile" />
        <AppInput placeholder="Password" secureTextEntry />

        <AppButton title="Login" onPress={handleLogin} />

        <Text style={styles.forgot}>Forgot Password?</Text>

        <Text
          style={styles.register}
          onPress={() => router.push('/(auth)/register')}
        >
          New user? Register
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  form: {
    gap: 12,
  },
  forgot: {
    textAlign: 'center',
    marginTop: 10,
  },
  register: {
    textAlign: 'center',
    marginTop: 10,
    color: '#2563eb',
  },
});
