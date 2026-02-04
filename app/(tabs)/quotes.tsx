import AppButton from '@/components/ui/AppButton';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function QuotesScreen() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        'https://jsonplaceholder.typicode.com/posts'
      );

      // Pick a random post as a "quote"
      const randomIndex = Math.floor(Math.random() * res.data.length);
      setQuote(res.data[randomIndex].title);
    } catch (error) {
      console.error(error);
      setQuote('Unable to fetch quote');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <Text style={styles.quote}>"{quote}"</Text>
          <AppButton title="Get New Quote" onPress={fetchQuote} />
        </>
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
  quote: {
    fontSize: 18,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
  },
});
