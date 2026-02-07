import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, Button, ActivityIndicator, FlatList, View, Image } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useState } from 'react';

//Lähteet: kurssimateriaali, React Nativen dokumantaatio

export default function App() {

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {

    try {
      setLoading(true);
      //console.log(search);
      const response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?i=" + search);

      if (!response.ok) {
        throw new Error("There was error in fetch: " + response.statusText)
      }

      const data = await response.json();
      setResults(data.meals);
      //console.log(data.meals);

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <Text>Find receipts by ingredients:</Text>
        <TextInput
          style={styles.textInput}
          onChangeText={text => setSearch(text)}
          value={search}
          keyboardType='text'
        />
        <Button title="Find" onPress={handleFetch} />


        {loading && <ActivityIndicator size="large" />}
        <FlatList
          style={styles.list}
          data={results}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) =>
            <View style={styles.food}>
              <Text>{item.strMeal}</Text>
              <Image
                style={{ width: 100, height: 100 }}
                source={{ uri: item.strMealThumb }}
              />
            </View>
          }
        />

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 10,
    margin: 10,
  },
  textInput: {
    borderWidth: 1,
    padding: 1,
    width: 150,
    marginTop: 5,
    marginBottom: 15,
  },
  list: {
    marginTop: 20,
  },
  food: {
    marginBottom: 20,
    alignItems: 'center',
  }
});
