import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export const RoundButton = ({
  style = {},
  textStyle = {},
  size = 125,
  children,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[styles(size).radius, style]}
      onPress={props.onPress}>
      {children ? (
        children
      ) : (
        <Text style={[styles(size).text, textStyle]}>{props.title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = (size) =>
  StyleSheet.create({
    radius: {
      borderRadius: size / 2,
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: '#000',
      borderWidth: 2,
    },
    text: { color: '#000', fontSize: size / 3 },
  });
