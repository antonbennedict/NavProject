import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

export default function App({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTto2FAyDcVdkmBMoF6n2yUjp95Z3-74bobGQ&s' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
        <Text style={styles.Text}>Welcome to HomeScreen!</Text>
        <Button
          title="Back"
          onPress={() => navigation.navigate("Login")} />
        <StatusBar style="auto" />

        <Image source={{ uri: 'https://www.naukri.com/campus/career-guidance/wp-content/uploads/2024/03/Top-Programming-Languages-to-Learn-in-2024.png' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Text: {
    fontSize: 50,
    marginBottom: 40,
    fontWeight: 'bold',
    color: '#333'
  }
});