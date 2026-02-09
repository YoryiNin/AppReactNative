import React from'react'
import { View,Image, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';


export default function Practicar ({navigation}: any){


return(<View style= {styles.Container}>

    <Text  style ={styles.name}>Juan Pablo y Duarte</Text>

 <View style={styles.inputcontainer}>
        <TextInput placeholder='Agrega informacion' style={styles.input} />

      <TouchableOpacity style ={styles.addbutton}>
        <Text>Agregar</Text>
      </TouchableOpacity>
      </View>



    </View>);

}

const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
  },

  name: {
    fontSize: 25,
    marginBottom: 20,
    textAlign: 'center',
  },

  inputcontainer: {
    width: '65%',
    flexDirection: 'row',
    alignItems: 'center',

  },

  input: {
    borderWidth: 1,
    width: '100%',
    padding: 8,
    borderRadius: 16,
    height: 45,
    marginRight: 10,
     marginLeft: 10,
    paddingLeft: 16,

  },

  addbutton: {
    width: '35%',
    height: 45,
    backgroundColor: '#1b8dda',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
  },

  addtext: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
