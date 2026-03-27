import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function App() {
  const [senha, setSenha] = useState('');
  function adicionarNum(num) {
    setSenha(senha+num);
  }
  function limpar() {
    setSenha('');
  }
  function acessar() {
    Alert.alert("Bem vindo!")
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Terminal de controle de acesso</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha de acesso"
        value={senha}
        editable={false}
        onChangeText={setSenha}
      />

    <View style={styles.teclado}>
      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('1')}>
        <Text style={styles.textoBotao}>1</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('2')}>
        <Text style={styles.textoBotao}>2</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('3')}>
        <Text style={styles.textoBotao}>3</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('4')}>
        <Text style={styles.textoBotao}>4</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('5')}>
        <Text style={styles.textoBotao}>5</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('6')}>
        <Text style={styles.textoBotao}>6</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('7')}>
        <Text style={styles.textoBotao}>7</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('8')}>
        <Text style={styles.textoBotao}>8</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('9')}>
        <Text style={styles.textoBotao}>9</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoNumero} onPress={() => adicionarNum('0')}>
        <Text style={styles.textoBotao}>0</Text>
      </TouchableOpacity>
    </View>
    <TouchableOpacity style={styles.limpar} onPress={limpar}>
      <Text style={styles.textoBtn}>Limpar</Text>
    </TouchableOpacity>
        <TouchableOpacity style={styles.acessar} onPress={acessar}>
      <Text style={styles.textoBtn}>Acessar</Text>
    </TouchableOpacity>
      <StatusBar style="auto" />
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
    limpar: {
    backgroundColor: '#EB5757', // vermelho
    width: 140,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    elevation: 4
  },
    acessar: {
    backgroundColor: '#27AE60', // verde
    width: 140,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    elevation: 4
  },

    titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  textoBtn: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: 'bold'
  },

  botaoNumero: {
  backgroundColor: '#2F80ED',
  width: 70,
  height: 70,
  borderRadius: 35,
  justifyContent: 'center',
  alignItems: 'center',
  margin: 10,

  // força 3 por linha
  flexBasis: '25%',

  elevation: 5,
  },

    input: {
    width: '80%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 15,
  },

  textoBotao: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold'
  },

  teclado: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  width: 250
}
});
