import {View, Text, StyleSheet, FlatList } from "react-native";
import { spacing, fontSizes} from "../utils/sizes"
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


export const FocusHistory = ({history}) => {
  if(!history || !history.length) return <Text style={[styles.title, { paddingLeft: spacing.md }]}> Yet to Focus anithing </Text>;

  const renderItem = ({item}) => <Text style={styles.list}><MaterialCommunityIcons name="check-circle" size={fontSizes.lg} /> {item}</Text>

  return (
    <View style={styles.container}>
     <Text style={styles.title}> You have focused on </Text>
     <FlatList data={history} renderItem={renderItem} keyExtractor={(item, index) => index.toString()}  />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
  },
  title: {
    fontSize: fontSizes.lg,
    textTransform: 'capitalize',
    fontWeight: "bold",
    color: "#212121",
  },
  list: {
    fontSize: fontSizes.lg,
    paddingLeft: spacing.md,
    color: "#2E7D32"
  }
})