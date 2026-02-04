import AppButton from '@/components/ui/AppButton';
import AppHeader from '@/components/ui/AppHeader';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <AppHeader title="MyExpoApp" />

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

        
        <View style={styles.row}>
          <View style={styles.halfButton}>
            <AppButton
              title="Currency"
              onPress={() => router.push('/(tabs)/currency')}
            />
          </View>

          <View style={styles.halfButton}>
            <AppButton
              title="Quotes"
              onPress={() => router.push('/(tabs)/quotes')}
            />
          </View>
        </View>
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
    justifyContent: 'center',
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    marginTop: 12,
  },
  halfButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});
