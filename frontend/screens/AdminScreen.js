import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, Alert } from 'react-native';

const AdminScreen = () => {
  const [forms, setForms] = useState([]);

  const fetchForms = async () => {
    try {
      const response = await fetch('http://10.0.2.2:3000/forms');
      const data = await response.json();
      if (data.message === 'success') {
        setForms(data.data);
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const handleRead = (item) => {
    Alert.alert(
      'Form Details',
      `Ad Soyad: ${item.ad_soyad}\nGörev Tarihleri: ${item.gorev_tarihleri}`
    );
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://10.0.2.2:3000/forms/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.message === 'deleted') {
        fetchForms();
      } else {
        Alert.alert('Error', 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>
      <FlatList
        data={forms}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.formItem}>
            <Text>{item.ad_soyad}</Text>
            <View style={styles.buttons}>
              <Button title="Read" onPress={() => handleRead(item)} />
              <Button title="Delete" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  formItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  buttons: {
    flexDirection: 'row',
  },
});

export default AdminScreen;
