import { Text, View } from "react-native";
import styles from '../styles';

export default function Favoritos() {
    return(
        <View style={styles.container}>
            <Text style={styles.textoTitulo}>Meus Favoritos</Text>
            <Text style={styles.textoSubtitulo}>Pets que você curte</Text>
        </View>
    )
}