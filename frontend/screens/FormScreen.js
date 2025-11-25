import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const FormScreen = () => {
  const [adSoyad, setAdSoyad] = useState('');
  const [gorevTarihleri, setGorevTarihleri] = useState('');

  const handleSave = async () => {
    try {
      const response = await fetch('http://10.0.2.2:3000/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ad_soyad: adSoyad, gorev_tarihleri: gorevTarihleri }),
      });
      const data = await response.json();
      if (data.message === 'success') {
        Alert.alert('Success', 'Form submitted successfully');
        setAdSoyad('');
        setGorevTarihleri('');
      } else {
        Alert.alert('Error', 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Form</Text>
      <TextInput
        style={styles.input}
        placeholder="Ad Soyad"
        value={adSoyad}
        onChangeText={setAdSoyad}
      />
      <TextInput
        style={styles.input}
        placeholder="Görev Tarihleri"
        value={gorevTarihleri}
        onChangeText={setGorevTarihleri}
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingLeft: 8,
  },
});

export default FormScreen;
