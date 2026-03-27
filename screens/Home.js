import { Text, View } from "react-native";
import styles from '../styles';

export default function Home() {
    return(
        <View style={styles.container}>
            <Text style={styles.textoTitulo}>Bem vindo (home)</Text>
            <Text style={styles.textoSubtitulo}>Encontre seu novo melhor amigo!</Text>
        </View>
    )
}

