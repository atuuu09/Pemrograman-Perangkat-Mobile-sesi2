import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";

const App: React.FC = () => {
  const [berat, setBerat] = useState<string>("");
  const [tinggi, setTinggi] = useState<string>("");
  const [hasil, setHasil] = useState<string | null>(null);
  const [kategori, setKategori] = useState<string>("");

  const hitungIMT = () => {
    const beratNum = parseFloat(berat);
    const tinggiNum = parseFloat(tinggi);

    if (isNaN(beratNum) || isNaN(tinggiNum) || tinggiNum === 0) {
      setHasil("Masukkan angka yang valid!");
      setKategori("");
      return;
    }

    const tinggiMeter = tinggiNum / 100;
    const imt = beratNum / (tinggiMeter * tinggiMeter);
    setHasil(imt.toFixed(2));

    if (imt < 18.5) setKategori("Kurus");
    else if (imt < 24.9) setKategori("Normal");
    else if (imt < 29.9) setKategori("Kelebihan berat badan");
    else setKategori("Obesitas");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kalkulator IMT</Text>
      <Text style={styles.subtitle}>Temukan keseimbangan tubuhmu 🌿</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Berat Badan (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 50"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={berat}
          onChangeText={setBerat}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Tinggi Badan (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 160"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={tinggi}
          onChangeText={setTinggi}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={hitungIMT}>
        <Text style={styles.buttonText}>Hitung IMT</Text>
      </TouchableOpacity>

      {hasil && (
        <View style={styles.resultBox}>
          <Text style={styles.result}>IMT Anda: {hasil}</Text>
          <Text style={styles.category}>Kategori: {kategori}</Text>
        </View>
      )}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5", // abu lembut
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#7A7A7A",
    marginBottom: 30,
    textAlign: "center",
    fontStyle: "italic",
  },
  inputContainer: {
    width: "85%",
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    color: "#555555",
    marginBottom: 6,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#E0C9CB", // dusty pink
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    color: "#333333",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  button: {
    backgroundColor: "#D8A7B1", // rose gold pastel
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 25,
    shadowColor: "#D8A7B1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
    letterSpacing: 0.5,
  },
  resultBox: {
    marginTop: 35,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3D5D8",
    padding: 20,
    borderRadius: 15,
    width: "85%",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  result: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#C17C89",
  },
  category: {
    fontSize: 17,
    marginTop: 8,
    color: "#7A7A7A",
  },
});
