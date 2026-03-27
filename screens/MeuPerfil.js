import { Text, View } from "react-native";
import styles from '../styles';

export default function MeuPerfil() {
    return(
        <View style={styles.container}>
            <Text style={styles.textoTitulo}>Meu perfil</Text>
            <Text style={styles.textoSubtitulo}>Ajuste suas preferencias</Text>
        </View>
    )
}