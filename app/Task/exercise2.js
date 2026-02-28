import { useCallback, useMemo, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const Exercise2 = () => {
  const [score, setScore] = useState(0);
  const [text, setText] = useState('');

  // useMemo: Sadece 'text' değiştiğinde çalışır. 
  // Skor arttığında bu filtreleme işlemi tekrar yapılmaz, performansı korur.
  const memoizedData = useMemo(() => {
    console.log("Ağır hesaplama (Filtreleme) yapılıyor...");
    return ["Ejderha", "Şövalye", "Büyücü", "Okçu"].filter(item => 
      item.toLowerCase().includes(text.toLowerCase())
    );
  }, [text]);

  // useCallback: Fonksiyonun referansını sabit tutar.
  const incrementScore = useCallback(() => {
    setScore(s => s + 10);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skor: {score}</Text>
      <Button title="Skoru Arttır" onPress={incrementScore} />
      
      <TextInput 
        placeholder="Karakter ara..." 
        style={styles.input}
        onChangeText={setText}
      />
      
      <Text style={{fontWeight: 'bold', marginTop: 10}}>Filtrelenmiş Liste:</Text>
      {memoizedData.map(item => <Text key={item} style={styles.item}>{item}</Text>)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 40, flex: 1 },
  title: { fontSize: 24, marginBottom: 10 },
  input: { borderBottomWidth: 1, marginVertical: 10, padding: 5 },
  item: { padding: 5, fontSize: 16 }
});

export default Exercise2;