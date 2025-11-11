
import { useState, useEffect } from 'react';
import { StyleSheet, TextInput, Button, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [name, setName] = useState<string | null>(null);
  const [storedName, setStoredName] = useState<string | null>(null);

  useEffect(() => {
    const checkName = async () => {
      const savedName = await AsyncStorage.getItem('name');
      if (savedName) {
        setStoredName(savedName);
      }
    };
    checkName();
  }, []);

  const handleSaveName = async () => {
    if (name) {
      await AsyncStorage.setItem('name', name);
      setStoredName(name);
      setName(null); 
    }
  };

  const handleForgetName = async () => {
    await AsyncStorage.removeItem('name');
    setStoredName(null);
  };

  return (
    <ThemedView style={styles.container}>
      {storedName ? (
        <View style={styles.content}>
          <ThemedText type="title">Boas-vindas, {storedName}!</ThemedText>
          <View style={styles.button}>
            <Button title="Esquecer nome" onPress={handleForgetName} color="#FF6347"/>
          </View>
        </View>
      ) : (
        <View style={styles.content}>
          <ThemedText type="title">Qual é o seu nome?</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={name || ''}
            onChangeText={setName}
            placeholderTextColor="#999"
          />
          <View style={styles.button}>
            <Button title="Salvar" onPress={handleSaveName} color="#4682B4" />
          </View>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#D9EB7F',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    width: '100%',
    marginTop: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333'
  },
  button: {
    marginTop: 20,
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  }
});
