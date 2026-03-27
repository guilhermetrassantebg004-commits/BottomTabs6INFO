import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons as Icon} from '@expo/vector-icons'

import Home from './screens/Home';
import Explorar from './screens/Explorar';
import Favoritos from './screens/Favoritos';
import MeuPerfil from './screens/MeuPerfil';

const Tab= createBottomTabNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor: '#d30e0e',
            tabBarActiveBackgroundColor: '#d6dad6',
            tabBarInactiveTintColor: '#05010173',
            tabBarLabelStyle:{
              fontSize: 12,
              fontWeight: '900',
            }
        }}>
            <Tab.Screen name="Inicio" component={Home}
            options={{
              tabBarIcon: ({color, size}) => <Icon name='paw'
              size= {size} color= {color} />
            }}
            />
            
            <Tab.Screen name="Explorar" component={Explorar}
            options={{
              tabBarIcon: ({color, size}) => <Icon name='search'
              size= {size} color= {color} />
            }}
            />

            <Tab.Screen name="Favoritos" component={Favoritos}
            options={{
              tabBarIcon: ({color, size}) => <Icon name='paw'
              size= {size} color= {color} />
            }}
            />

            <Tab.Screen name="Meu Perfil" component={MeuPerfil}
            options={{
              tabBarIcon: ({color, size}) => <Icon name='paw'
              size= {size} color= {color} />,
              tabBarBadge: 10,
              tabBarBadgeStyle:{
                backgroundColor: '#0615eb',
                color: '#000'
              }
            }}
            />
        </Tab.Navigator>
        <StatusBar style="auto"/>
      </NavigationContainer>
  );
}

