import { View, ScrollView, Text } from 'react-native';
import { styles } from '../css/styles';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeTitle}>
          BIENVENIDOS A MI GYM
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.imageBox}>
          {/* Aquí puedes agregar imágenes */}
        </View>
        <View style={styles.imageBox}>
          {/* Aquí puedes agregar imágenes */}
        </View>
        <View style={styles.imageBox}>
          {/* Aquí puedes agregar imágenes */}
        </View>
        <View style={styles.imageBox}>
          {/* Aquí puedes agregar imágenes */}
        </View>
      </View>
    </ScrollView>
  );
}
