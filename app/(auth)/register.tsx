import AppButton from '@/components/ui/AppButton';
import AppInput from '@/components/ui/AppInput';
import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();

  const handleRegister = () => {
    Alert.alert('Success', 'Registered successfully');

    // ✅ Web-safe navigation
    setTimeout(() => {
      router.replace('/(auth)/login');
    }, 100);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registeration Page</Text>

      <View style={styles.form}>
        <AppInput placeholder="Name" />
        <AppInput placeholder="Email / Mobile" />
        <AppInput placeholder="Password" secureTextEntry />
        <AppInput placeholder="Confirm Password" secureTextEntry />

        <AppButton title="Register" onPress={handleRegister} />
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
});
