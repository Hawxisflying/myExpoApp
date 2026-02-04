import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AppButton from '@/components/ui/AppButton';
import AppHeader from '@/components/ui/AppHeader';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <AppHeader title="MyExpoApp" />

      {/* CENTERED CONTENT */}
      <View style={styles.centerContent}>
        <AppButton
          title="Profile"
          onPress={() => router.push('/(tabs)/profile')}
        />
        <AppButton title="Settings" onPress={() => {}} />
        <AppButton title="About" onPress={() => {}} />
        <AppButton
          title="Logout"
          onPress={() => router.replace('/(auth)/login')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center', // 👈 vertical center
    padding: 16,
  },
});
