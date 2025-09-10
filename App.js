import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, Keyboard, TouchableOpacity, View, useColorScheme } from 'react-native';


// --------------- Area do Tema LIGHT DARK ----------------------

const lightTheme = {
  background: "#f0f0f0",
  text: "#212121",
  label: "#555",
  border: "#ccc",
  buttonPrimary: "#999",
  buttonDanger: "#ecab0f",
  result: "#007bff",
  infoBg: "#ffffff",
  inforBorder: "#eee",
};

const darkTheme = {
  background: "#121212",
  text: "#f5f5f5",
  label: "#aaaaaa",
  border: "#444",
  buttonPrimary: "#333",
  buttonDanger: "#ffdb58",
  result: "#66ccff",
  infoBg: "#1e1e1e",
  inforBorder: "#333",
};


// ---------- Cotações fixas no código -------------

export default function App() {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? darkTheme : lightTheme;
  const styles = createStyles(theme);

  const [valorDigitado,setValorDigitado] = useState("");
  const [resultado, setResultado] = useState(0)


  const addValor = (number) => {
    setValorDigitado(valorDigitado + number);
  }


  const handleClear = () => {
    setValorDigitado("");
  } 



  


  return (
    <View style={styles.container}>
      <StatusBar style="auto" />


        {/* VISOR DE NUMEROS LEGAIS E FODAS E MUITO BOMBA */}

        
        <Text style={styles.inputLabel}>Calculadora</Text>
        <TextInput style={styles.input}
          placeholderTextColor={scheme === "dark" ? "#aaa" : "#888"}
          keyboardType="numeric"
          value={valorDigitado}
      />
      
        {/* Primeira Fileira */}

      <View style={styles.buttonGroup}>
      <TouchableOpacity onPress={() => addValor(1)} style={styles.button}>
        <Text style={styles.buttonText}>1</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleIncrement} style={styles.button}>
        <Text style={styles.buttonText}>2</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(3)} style={styles.button}>
        <Text style={styles.buttonText}>3</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>×</Text>
      </TouchableOpacity>
      </View>


      {/* Segunda Fileira */}

      <View style={styles.buttonGroup}>
      <TouchableOpacity onPress={() => addValor(4)} style={styles.button}>
        <Text style={styles.buttonText}>4</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(5)} style={styles.button}>
        <Text style={styles.buttonText}>5</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(6)} style={styles.button}>
        <Text style={styles.buttonText}>6</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={somar}
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>

      </View>

      {/* Terceira Fileira */}

      <View style={styles.buttonGroup}>
      <TouchableOpacity onPress={() => addValor(7)} style={styles.button}>
        <Text style={styles.buttonText}>7</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(8)} style={styles.button}>
        <Text style={styles.buttonText}>8</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(9)} style={styles.button}>
        <Text style={styles.buttonText}>9</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>

      </View>
      

      {/* Fifleiro de Funções */}

      <View style={styles.buttonGroup}>
      <TouchableOpacity onPress={handleClear}
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>CE</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => addValor(0)} style={styles.button}>
        <Text style={styles.buttonText}>0</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>=</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.clearButton]}
        >
        <Text style={styles.buttonText}>÷</Text>
      </TouchableOpacity>

      </View>



    </View>
  );
}

const createStyles = (theme) =>
   StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: 20,     // Padding direto no container principal
    justifyContent: 'center', // Centraliza o conteúdo verticalmente
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.text,
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer:{
    marginBottom:15,
   },
   inputLabel:{
     fontSize:16,
     color: theme.label,
     marginBottom:5,
   },
   input:{
     borderWidth:1,
     borderColor: theme.border,
     borderRadius:8,
     padding:12,
     fontSize:18,
     textAlign:'right',
     color: theme.text,
   },
  buttonGroup:{
    flexDirection:"row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  button: {
    backgroundColor: theme.buttonPrimary,
    padding: 27,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
  },
  clearButton: {
    backgroundColor: theme.buttonDanger,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultTitle:{
    fontSize:16,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:10,
    color: theme.text,
  },
  convertedValueText:{
    fontSize: 16,
    textAlign:"center",
    marginBottom: 5,
    color: theme.label,
  },
  finalResultText:{
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    color: theme.result,
  },
  cotacaoInfoContainer:{
    marginTop: 20,
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: theme.inforBorder,
    alignItems: "center",
    backgroundColor: theme.infoBg,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 3,
  },
  containerInfoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 5,
    color: theme.text,
  },
  containerInfoText: {
    fontSize: 14,
    color: theme.label,
  },
});
