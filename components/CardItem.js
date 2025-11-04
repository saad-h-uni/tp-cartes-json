import React from 'react';
import { Linking, View, Text, Button, Image, StyleSheet, Alert } from 'react-native';
// export par défaut
export default function CardItem({ title, description, image, lien }) {
  return (
    // on crée une nouvelle vue et on applique le style défini
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        <Button title="Commencer à apprendre !" onPress={() => {
        alert(`Lien: ${lien}`); // on ajoute un bouton avec un titre. Quand on appuie dessus, il nous envoie au lien de chaque carte
        Linking.openURL(lien);}} // ici on utilise la fonction prédéfinie openURL du composant importé Linking pour envoyer l'utilisateur vers le site
    />
      </View>
    </View>
  );
}

// le stylesheet qu'on va utiliser pour les éléments de cette page.
const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3, // ombre Android
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#555' }
});
