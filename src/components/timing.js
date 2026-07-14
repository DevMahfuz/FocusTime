import {StyleSheet} from 'react-native';
import { RoundButton } from './roundButton';

export const Timing = ({ onChangeTime  }) => {
  return (
    <>
      <RoundButton  title="5" onPress={() => onChangeTime(5)} size={100}/>
      <RoundButton  title="15" onPress={() => onChangeTime(15)} size={100}/>
      <RoundButton  title="20" onPress={() => onChangeTime(20)} size={100} />
    </>
  );
};
