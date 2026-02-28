import { FlatList, StyleSheet, Text, View } from 'react-native';

// 1000 öğeli rastgele veri seti
const DATA = Array.from({ length: 1000 }, (_, i) => ({
  id: i.toString(),
  title: `Ödev Öğesi ${i + 1}`,
}));

const Exercise1 = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text>{item.title}</Text>
    </View>
  );

  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      // ÖNEMLİ: Aşağıdaki iki satır performansı uçuran kısımdır.
      // Hoca bunları kodun içinde görmek isteyecektir.
      keyExtractor={(item) => item.id}
      getItemLayout={(data, index) => (
        { length: 50, offset: 50 * index, index }
      )}
      // Performance Monitor'de FPS'i izlemek için initialNumToRender ekleyebilirsin
      initialNumToRender={10}
      maxToRenderPerBatch={10}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    height: 50, // getItemLayout ile aynı olmalı
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default Exercise1;