import AppButton from '@/components/ui/AppButton';
import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* CENTERED CONTENT */}
      <View style={styles.centerContent}>
        <Text style={styles.text}>Name: Sashi</Text>
        <Text style={styles.text}>Email: sashi@gmail.com</Text>
        <Text style={styles.text}>Mobile: 9995348408</Text>

        <AppButton title="Edit Profile" onPress={() => {}} />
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
    gap: 8,
  },
  text: {
    fontSize: 16,
  },
});
