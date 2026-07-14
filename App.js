import { useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from './src/utils/color';
import { Focus } from './src/features/Focus';
import { Timer } from './src/features/Timer';
import { FocusHistory } from './src/features/focusHistory';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [focusSubject, setFocusSubject] = useState(null);
  const [history, setHistory] = useState([]);

  const saveHistory = async (history) => {
    try {
      await await AsyncStorage.setItem('focusHistory', JSON.stringify(history));
    } catch (e) {
      console.log('Failed to save history.', e);
    }
  };

  const loadHistory = async () => {
    try {
      const storedHistory = await AsyncStorage.getItem('focusHistory');

      if (storedHistory !== null) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.log('Failed to load history.', e);
    }
  };
  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {focusSubject ? (
          <Timer
            focusSubject={focusSubject}
            onTimerEnd={(subject) => setHistory([...history, subject])}
            clearSubject={() => setFocusSubject(null)}
          />
        ) : (
          <>
            <Focus addSubject={setFocusSubject} />
            <FocusHistory history={history} />
          </>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.yellow,
  },
});
