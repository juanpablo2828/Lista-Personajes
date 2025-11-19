import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getCharacterImageUrl } from "../api/theSimpsons";
import styles from "../styles/CharacterStyles";

const CharacterCard = ({ item }) => {
  const navigation = useNavigation();
  const imageUri = getCharacterImageUrl(item?.portrait_path);

  const handlePress = () => {
    navigation.navigate('Profile', { character: item });
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.card}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.avatar}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.avatar, styles.portraitFallback]}>
            <Text style={styles.portraitFallbackText}>?</Text>
          </View>
        )}
        <Text style={styles.name}>{item?.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default CharacterCard;