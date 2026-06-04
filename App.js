import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [converted, setConverted] = useState(false);

  const pickPDF = () => {
    // simulasi memilih file PDF
    setSelectedFile("Dokumen.pdf");
    setConverted(false);
  };

  const convertPDF = () => {
    if (!selectedFile) {
      Alert.alert("Peringatan", "Pilih file PDF terlebih dahulu");
      return;
    }

    setLoading(true);

    // simulasi proses konversi di server
    setTimeout(() => {
      setLoading(false);
      setConverted(true);
      Alert.alert(
        "Berhasil",
        "File berhasil dikonversi ke Word di server"
      );
    }, 3000);
  };

  const downloadWord = () => {
    Alert.alert("Download", "Dokumen Word berhasil diunduh");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PDF to Word Converter</Text>

      <TouchableOpacity style={styles.button} onPress={pickPDF}>
        <Text style={styles.buttonText}>Pilih PDF</Text>
      </TouchableOpacity>

      {selectedFile && (
        <Text style={styles.fileName}>
          File: {selectedFile}
        </Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={convertPDF}
      >
        <Text style={styles.buttonText}>Konversi ke Word</Text>
      </TouchableOpacity>

      {loading && (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" />
          <Text>Mengonversi...</Text>
        </View>
      )}

      {converted && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#28a745" }]}
          onPress={downloadWord}
        >
          <Text style={styles.buttonText}>
            Download Word
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  fileName: {
    marginTop: 15,
    textAlign: "center",
  },
});