import React,{useState} from "react";
import { View, Text, TextInput, Button, StyleSheet,ScrollView,TouchableOpacity } from 'react-native';

export default function Numeros(){


   const [n1, SetN1] = useState('');
   const [n2, SetN2] = useState('');
   const [n3, SetN3] = useState('');

   const [mayor, SetMayor] = useState(null);
   const [menor, SetMenor] = useState(null);
   const [promedio, SetPromedio] = useState(null);


    function calcular (){
        let num1 = Number(n1);
        let num2 = Number(n2);
        let num3 = Number(n3);
        

        // mayor
        let tempmayor = num1
       if(num2 > tempmayor){

        tempmayor = num2

       }

           if(num3 > tempmayor){

        tempmayor = num3

       }

       //menor

          let tempmenor = num1
       if(num2 < tempmenor){

        tempmenor = num2

       }

           if(num3 < tempmenor){

        tempmenor = num3

       }

       //promedio

       let tempromedio =(num1 + num2 + num3) / 3;

     SetMayor(tempmayor);
     SetMenor(tempmenor);
     SetPromedio(tempromedio);

    }





return(


    <View style ={styles.container}>

           <TextInput
                style= {styles.input}
               placeholder="Numero 1"
               keyboardType="numeric"
                onChangeText={SetN1}>
                </TextInput>

                  <TextInput
                style= {styles.input}
               placeholder="Numero 2"
               keyboardType="numeric"
                onChangeText={SetN2}>
                </TextInput>

                  <TextInput
                style= {styles.input}
               placeholder="Numero 3"
               keyboardType="numeric"
                onChangeText={SetN3}>
                </TextInput>

                 <TouchableOpacity style ={styles.TouchableOpacity} onPress={calcular}>
                                       <Text style={styles.textotouch}>Calcular</Text>
                            </TouchableOpacity>



             {mayor !== null && (

                <View style = {styles.resultado}>
                    <Text> Mayor: {mayor}</Text>
                    <Text> Menor: {menor}</Text>
                    <Text> promedio: {promedio}</Text>
                </View>





             )}



    </View>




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
    borderRadius: 25,
    textAlign: 'center'
    
    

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

   },

   resultado:{

   }

})
