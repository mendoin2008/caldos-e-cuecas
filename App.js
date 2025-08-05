import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const caldosecuecas = [
  {
    id: '1',
    nome: 'Lingerie de Beringela',
    descricao: 'Berinjela assada recheada, cortada no formato de cueca.',
    imagem:require('./beringela.png'),
    preco: 'R$ 50,00',
    avaliacao: 4,
  },
  {
    id: '2',
    nome: 'Cuecas Crocantes',
    descricao: 'Bolinhos de queijo em formato de cueca.',
    imagem: require('./cuecascrocantes.png'),
    preco: 'R$ 50,00',
    avaliacao: 5,
  },
  {
    id: '3',
    nome: 'Calcinhas de Folhado',
    descricao:'Pastéis folheados em formato de cueca.',
    imagem:require('./calcinhafolheada.png'),
    preco: 'R$ 45,00',
    avaliacao: 5,
  },
];

const Estrelas = ({ qtd }) => {
  const estrelas = '★'.repeat(qtd) + '☆'.repeat(5 - qtd);
  return <Text style={styles.estrelas}>{estrelas}</Text>;
};

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Caldos e Cuecas</Text>
      <FlatList
        data={caldosecuecas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={item.imagem}
              style={styles.imagem}
            />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.descricao}>{item.descricao}</Text>
            <Estrelas qtd={item.avaliacao} />
            <Text style={styles.preco}>{item.preco}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4B2E2B',
    padding: 16,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#C2A661',
  },
  card: {
    marginBottom: 20,
    backgroundColor: '#E0d7c6',
    padding: 16,
    borderRadius: 10,
    elevation: 2,
  },
  imagem: {
    width: '100%',
    resizeMode:'cover',
    height: 250,
    borderRadius: 10,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#C2A661',
  },
  descricao: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },

  estrelas: {
    fontSize: 18,
    marginTop: 6,
    color: '#3B3B3B',
  },
  preco: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
    color: '#3B3B3B',
  },
});