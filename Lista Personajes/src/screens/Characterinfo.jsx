import { View, Text, Image, ScrollView, FlatList } from "react-native";
import styles from "../styles/CharacterStyles";
import { getCharacterImageUrl } from "../api/theSimpsons";

export default function CharacterInfo({ route }) {
  const { character } = route.params;
  const imageUri = getCharacterImageUrl(character?.portrait_path);

  return (
    <ScrollView style={styles.detailContainer}>
      <View style={styles.detailContent}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.detailAvatar}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.detailAvatar, styles.portraitFallback]}>
            <Text style={styles.portraitFallbackText}>?</Text>
          </View>
        )}
        <Text style={styles.infoLabel}>Nombre:</Text>
        <Text style={styles.detailName}>{character?.name}</Text>

        {character?.age && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Edad:</Text>
            <Text style={styles.infoValue}>{character.age} años</Text>
          </View>
        )}

        {character?.gender && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Género:</Text>
            <Text style={styles.infoValue}>{character.gender}</Text>
          </View>
        )}

        {character?.occupation && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Ocupación:</Text>
            <Text style={styles.infoValue}>{character.occupation}</Text>
          </View>
        )}

        {character?.status && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Estado:</Text>
            <Text style={styles.infoValue}>{character.status}</Text>
          </View>
        )}

        {character?.birthdate && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Cumpleaños:</Text>
            <Text style={styles.infoValue}>{character.birthdate}</Text>
          </View>
        )}

        {character?.phrases && character.phrases.length > 0 && (
          <View style={styles.phrasesSection}>
            <Text style={styles.phrasesTitle}>Frases Famosas:</Text>
            <FlatList
              data={character.phrases}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.phraseItem}>
                  <Text style={styles.phraseText}>• {item}</Text>
                </View>
              )}
              scrollEnabled={false}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}
