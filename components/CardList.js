import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CardItem from './CardItem';

// import du JSON local
import cards from '../data/cards.json';

// on exporte la fonction CardList, on peut donc l'utiliser ailleurs
export function CardList() {
// on crée un item avec les composants rempli par les propriétés du fichier JSON importé 
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
      lien={item.lien}
    />
  );

  // le rendu de l'item est retourné
  return (
    // le style du composant
    <View style={styles.container}> 
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem} // cette fonction défini comment l'item est rendu
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
    />
        </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});

