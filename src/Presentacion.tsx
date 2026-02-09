import React from 'react';
import { View,Image, Text, TextInput, Button, StyleSheet,TouchableOpacity } from 'react-native';

// Matricula: 20231370
// Yoryi Nin de la Rosa

export default function Presentacion ({navigation}: any){

return (
    <View style={styles.container}>
      <View style={styles.card}>

      <Image
         source = {require ('../Assets/foto.png')}

          style = {styles.Image}
      />

            <Text style = {styles.name}>Yoryi </Text>
            <Text style = {styles.subtitle}>Nin de la Rosa</Text>

              <View style = {styles.buttonContainer}>

                <TouchableOpacity style ={styles.TouchableOpacity}
                onPress={()=> navigation.navigate ('Tabla')}
                >
                      <Text style={styles.textotouch}>Agregar</Text>
                      </TouchableOpacity>
              </View>


                 <View style = {styles.buttonContainer}>

                <TouchableOpacity style ={styles.TouchableOpacity}
                onPress={()=> navigation.navigate ('Numeros')}
                >
                   <Text style={styles.textotouch}>Ir a numeros</Text>

                </TouchableOpacity>


              </View>

            </View>
          </View>
);


}

const styles = StyleSheet.create({

    container:{
        flex: 1,
        backgroundColor:'rgb(255, 255, 255)',
        justifyContent: 'center',
        alignItems: 'center'
    },

   card:{
    width:'90%',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 5

   },
   name:{
    fontSize :22,
    fontWeight: 'bold',
    marginBottom: 15,
   color:'#000000'

   },

   subtitle:{
        fontSize :15,
        color:'#000000',
          marginBottom: 25,
   },
   buttonContainer:{
    width: '100%',
     marginBottom: 13,

   },

   Image:{
    width: 130,
    height:130,
    borderRadius:65,
    marginBottom: 5,
    marginTop: 10,
    backgroundColor:'#16266d'


   },

   TouchableOpacity:{
     width: '100%',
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