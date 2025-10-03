import { Text, View, Button, Alert, TextInput } from "react-native";

function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <MyComponent />
    </View>
  );
}

const MyComponent = () => {
  return (
    <View style={{ width: '100%', padding: 20 }}>
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 15,
        }}
      >
        Hallo ini Text
      </Text>

      <Button
        title="ini Button"
        onPress={() => Alert.alert('Tombol Ditekan!')}
        color="#2196f3"
      />

      <TextInput
        placeholder="Ini Text Input. Masukan teks di sini"
        style={{
          textAlign: 'center',
          height: 40,
          borderColor: 'gray',
          borderWidth: 1,
          marginTop: 10,
          paddingHorizontal: 10,
          fontSize: 15,
        }}
      />
    </View>
  );
};

export default App;
