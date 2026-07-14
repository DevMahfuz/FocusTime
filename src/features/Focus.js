import { useState } from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../utils/color';
import { TextInput } from 'react-native-paper';
import { spacing, fontSizes } from '../utils/sizes';
import { RoundButton } from '../components/roundButton';

export const Focus = ({ addSubject }) => {
  const [subject, setSubject] = useState('');
  
  const onPress = () => addSubject(subject);
  return (
    <View style={style.container}>
      <View style={style.innerContainer}>
        <Text style={style.title}>What would you like to focus on?</Text>
        <View style={style.inputContainer}>
          <TextInput
            style={{ flex: 1, marginRight: spacing.md }}
            label="Focus Subject"
            value={subject}
            onChangeText={setSubject}
          />
          <RoundButton
            title="+"
            size={50}
            onPress={onPress}
          />
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 0.2,
  },
  innerContainer: {
    flex: 1,
    padding: spacing.md,
  },
  title: {
    color: Colors.black,
    fontWeight: 'bold',
    fontSize: fontSizes.md,
  },
  inputContainer: {
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
