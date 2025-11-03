import React, { useState } from 'react';
import { Image } from 'react-native';
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Switch,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

export default function Formulario() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');
  const [limite, setLimite] = useState(0);
  const [estudante, setEstudante] = useState(false);

  function cadastrar() {
    if (!nome.trim() || !idade.trim() || !sexo.trim()) {
      const msg = 'Preencha todos os campos obrigatórios!';
      Platform.OS === 'web'
        ? window.alert(msg)
        : Alert.alert('Erro', msg);
      return;
    }

    const dados =
      `Nome: ${nome}\n` +
      `Idade: ${idade}\n` +
      `Sexo: ${sexo}\n` +
      `Limite: R$ ${limite.toFixed(0)}\n` +
      `Estudante: ${estudante ? 'Sim' : 'Não'}`;

    Platform.OS === 'web'
      ? window.alert('Cadastro realizado com sucesso!\n\n' + dados)
      : Alert.alert('Cadastro realizado com sucesso!', dados);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Cliente</Text>

      <Text style={styles.label}>Nome:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        onChangeText={(texto) => setNome(texto)}
      />

      <Text style={styles.label}>Idade:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        keyboardType="numeric"
        onChangeText={(texto) => setIdade(texto)}
      />

      <Text style={styles.label}>Sexo:</Text>
      <Picker
        selectedValue={sexo}
        onValueChange={(itemValue) => setSexo(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Selecione..." value="" />
        <Picker.Item label="Masculino" value="Masculino" />
        <Picker.Item label="Feminino" value="Feminino" />
      </Picker>

      <Text style={styles.label}>
        Limite inicial da conta: R$ {limite.toFixed(0)}
      </Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={2000}
        step={50}
        value={limite}
        onValueChange={(valor) => setLimite(valor)}
        minimumTrackTintColor="#FF6F00"
        maximumTrackTintColor="#002776"
        thumbTintColor="#FF6F00"
      />

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Estudante?</Text>
        <Switch
          value={estudante}
          onValueChange={(valorSwitch) => setEstudante(valorSwitch)}
          thumbColor={estudante ? '#FF6F00' : '#ccc'}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={cadastrar}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
      <Image
  source={{ uri: 'https://logospng.org/download/itau/logo-itau-4096.png' }}
  style={{ width: 50, height: 50 }}
  resizeMode="contain"
/>
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F2F2F2',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#002776',
  },
  label: {
    fontSize: 18,
    marginBottom: 5,
    color: '#002776',
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#FF6F00',
    marginBottom: 15,
    fontSize: 18,
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  picker: {
    height: 50,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF6F00',
    borderRadius: 5,
  },
  slider: {
    width: '100%',
    marginBottom: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#FF6F00',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
