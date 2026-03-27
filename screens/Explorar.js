import { Text, View } from "react-native";
import styles from '../styles';

export default function Explorar() {
    return(
        <View style={styles.container}>
            <Text style={styles.textoTitulo}>Procurar pets</Text>
            <Text style={styles.textoSubtitulo}>filtrar pets</Text>
        </View>
    )
}