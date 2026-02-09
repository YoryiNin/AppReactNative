// Matricula: 20231370
// Yoryi Nin de la Rosa

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import  {createNativeStackNavigator} from '@react-navigation/native-stack';
import Practicar from './src/Practicar';
import Presentacion from './src/Presentacion';
import Tabla from './src/Tabla';
import Numeros from './src/Numeros';

const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Presentacion">
        <Stack.Screen name="Practicar" component={Practicar} />
         <Stack.Screen name="Presentacion" component={Presentacion} />
              <Stack.Screen name="Tabla" component={Tabla} />
              <Stack.Screen name="Numeros" component={Numeros} />
 
      </Stack.Navigator>
    </NavigationContainer>
  );
}


