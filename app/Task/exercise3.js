import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Exercise3 = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // Bir sayaç başlatıyoruz
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
      console.log("Sayaç çalışıyor: ", seconds);
    }, 1000);

    // KRİTİK KISIM: Cleanup Fonksiyonu
    // Eğer bu fonksiyon olmazsa, bileşen kapansa bile sayaç arkada çalışmaya devam eder (Memory Leak).
    return () => {
      clearInterval(interval);
      console.log("Temizlik yapıldı, bellek sızıntısı engellendi!");
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Aktif Süre: {seconds} saniye</Text>
      <Text style={styles.subText}>Bu sayfadan çıktığında sayaç durur.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, fontWeight: 'bold' },
  subText: { color: 'gray', marginTop: 10 }
});

export default Exercise3;