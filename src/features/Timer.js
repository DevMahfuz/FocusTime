import { useState } from 'react';
import { View, Text, StyleSheet, Vibration } from 'react-native';
import { CountDown } from '../components/countDown';
import { ProgressBar } from 'react-native-paper';
import { fontSizes, spacing } from '../utils/sizes';
import { RoundButton } from '../components/roundButton';
import { Timing } from '../components/timing';
import { useKeepAwake } from 'expo-keep-awake';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const ONE_SECOND_IN_MS = 1000;

const PATTERN = [
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
];
export const Timer = ({ focusSubject, clearSubject, onTimerEnd }) => {
  useKeepAwake();
  const [progress, setProgress] = useState(1);
  const [isStarted, setIsStarted] = useState(false);
  const [minutes, setMinutes] = useState(0.1);

  const onEnd = (reset) => {
    Vibration.vibrate(PATTERN);
    setIsStarted(false);
    setProgress(1);
    reset();
    onTimerEnd(focusSubject);
  };

  return (
    <View style={styles.container}>
      <View style={styles.countDown}>
        <CountDown
          minutes={minutes}
          isPaused={!isStarted}
          onProgress={setProgress}
          onEnd={onEnd}
        />
        <Text style={styles.title}> Focusing on </Text>
        <Text style={styles.task}>{focusSubject} </Text>
      </View>
      <View>
        <ProgressBar style={{ height: '8' }} progress={progress} />
      </View>
      <View style={styles.timingWrapper}>
        <Timing onChangeTime={setMinutes} />
      </View>
      <View style={styles.buttonWrapper}>
        {!isStarted && (
          <RoundButton title="Start" onPress={() => setIsStarted(true)}>
            <MaterialCommunityIcons name="play" size={75} />
          </RoundButton>
        )}
        {isStarted && (
          <RoundButton title="Paus" onPress={() => setIsStarted(false)}>
            <MaterialCommunityIcons name="pause" size={75} />
          </RoundButton>
        )}
      </View>
      <View style={styles.clearSubjectWrapper}>
        <RoundButton size={75} title="-" onPress={clearSubject}>
          <MaterialCommunityIcons name="close" size={50} />
        </RoundButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  countDown: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#000',
    fontSize: fontSizes.lg,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    flexShrink: 1,
  },
  task: {
    fontSize: fontSizes.lg,
    textTransform: 'capitalize',
    flexShrink: 1,
    textAlign: 'center',
  },
  buttonWrapper: {
    flex: 0.3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timingWrapper: {
    flex: 0.1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  clearSubjectWrapper: {
    flex: 0.1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
