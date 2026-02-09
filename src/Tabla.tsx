import React,{useState} from "react";
import { View, Text, TextInput, Button, StyleSheet,ScrollView,TouchableOpacity } from 'react-native';


export default function Tabla(){


   const [numero, SetNumero] = useState('');
   const [reultado, SetResultado] = useState([]);

    function calcular (){
     let n = Number (numero);
     let lista =[];

     for(let i =1; i <= 14; i++){

        lista.push(n+ 'x' + i +'=' + (n * i) );


     }

     SetResultado (lista);

    }

return(
    <ScrollView contentContainerStyle ={styles.container}>

        <Text> Ingrese un numero</Text>
        <TextInput
        style= {styles.input}
        keyboardType="numeric"
        onChangeText={SetNumero}>

        </TextInput>
        

          <TouchableOpacity style ={styles.TouchableOpacity} onPress={calcular}>
                       <Text style={styles.textotouch}>Calcular</Text>
            </TouchableOpacity>



        {reultado.map ((item,index)=>(

          <Text key= {index}>{item}</Text>

        ))}

    </ScrollView>


);
}



const styles = StyleSheet.create({
container:{
    alignItems: 'center',
    padding: 25,
    
},

input:{
    borderWidth: 1,
    width: '70%',
    marginVertical: 10,
    padding: 7,
    borderRadius: 25
    

},

  TouchableOpacity:{
     width: '45%',
    height: 45,
    backgroundColor: '#1b8dda',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,

   },

   textotouch:{
    fontSize: 20,
   fontWeight: 'bold',
   color:'#ffff'



   }

})