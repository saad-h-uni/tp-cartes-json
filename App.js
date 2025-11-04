import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
// import nommé depuis CardList.js
import { CardList } from './components/CardList';

export default function App() {
  return (
    // On applique le style à la vue, on affiche une Status Bar en haut, et puis on appelle la vue CardList importée qui affiche la liste des cartes
    < View style={styles.screen}>
      <StatusBar /> 
      <CardList />
    </ View >
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
