import AppButton from '@/components/ui/AppButton';
import axios from 'axios';
import { useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function CurrencyScreen() {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const convertCurrency = async () => {
    if (!amount || !from || !to) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setResult(null);
    setError('');

    try {
      const response = await axios.get(
        'https://api.frankfurter.app/latest',
        {
          params: {
            amount: Number(amount),
            from: from.toUpperCase(),
            to: to.toUpperCase(),
          },
        }
      );

      const convertedValue =
        response.data?.rates?.[to.toUpperCase()];

      if (convertedValue !== undefined) {
        setResult(convertedValue);
      } else {
        setError('Invalid currency code');
      }
    } catch (err) {
      setError('Failed to fetch currency data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Currency Converter</Text>

      <TextInput
        style={styles.input}
        placeholder="Amount (e.g. 10)"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="From Currency (e.g. USD, EUR)"
        value={from}
        onChangeText={(text) => setFrom(text.toUpperCase())}
        autoCapitalize="characters"
      />

      <TextInput
        style={styles.input}
        placeholder="To Currency (e.g. INR, JPY)"
        value={to}
        onChangeText={(text) => setTo(text.toUpperCase())}
        autoCapitalize="characters"
      />

      <AppButton title="Convert" onPress={convertCurrency} />

      {loading && (
        <ActivityIndicator size="large" style={{ marginTop: 10 }} />
      )}

      {result !== null && (
        <Text style={styles.result}>
          Converted Amount: {result}
        </Text>
      )}

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}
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
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  result: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '600',
    color: 'green',
  },
  error: {
    textAlign: 'center',
    marginTop: 16,
    color: 'red',
    fontWeight: '500',
  },
});
