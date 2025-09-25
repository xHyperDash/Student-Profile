import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  Linking,
  StyleSheet,
  ScrollView,
  ImageBackground
} from "react-native";
import { useFonts } from "expo-font";

export default function App() {
  const [fontsLoaded] = useFonts({
    "Nunito-Regular": require("./assets/fonts/Nunito-Regular.ttf"),
    "Nunito-Bold": require("./assets/fonts/Nunito-Bold.ttf"),
    "Nunito-Light": require("./assets/fonts/Nunito-Light.ttf"),
  });

  if (!fontsLoaded) return null;

  const student = {
    name: "Diego Fontalvo",
    bio:
      "Estudiante de Ingeniería Informática de octavo semestre. Apasionado por el deporte, el desarrollo de software y la música.",
    photo: require("./assets/img/mi_cara.jpg"),
    "bg-img": require("./assets/img/xtachyon_no_gradient_white.png"),
    songs: [
      { title: "Hydra — F-777", url: "https://www.youtube.com/watch?v=6cN2CWLsEE0" },
      { title: "High Enough — Grant", url: "https://www.youtube.com/watch?v=63ud6nAXuHI" },
    ],
  };

  const openUrl = async (url) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) Linking.openURL(url);
  };

  return (
    <ImageBackground
      defaultSource={student["bg-img"]}
      source={student["bg-img"]}
      resizeMode="cover"
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={[styles.overlay,
      { backgroundColor: "rgba(0,0,0,0.92)" } // ← sube/baja el 0.45 para cambiar la opacidad percibida
      ]}
      />

      <View style={styles.overlay} pointerEvents="none" />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.glassCard}>
          <Text style={styles.title}>{student.name}</Text>

          <Image source={student.photo} style={styles.image} />

          <Text style={styles.paragraph}>{student.bio}</Text>

          <Text style={[styles.name, { textAlign: "center", marginTop: 8 }]}>
            Canciones favoritas
          </Text>

          {student.songs.map((song, idx) => (
            <Pressable
              key={idx}
              onPress={() => openUrl(song.url)}
              style={styles.songButton}
              android_ripple={{ color: "#e6f0ff" }}
            >
              <Text style={styles.songText}>{song.title}</Text>
            </Pressable>
          ))}

          <Text style={styles.mini}>Fuente: Nunito, Sans-serif</Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  backgroundImage: { width: "100%", height: "100%" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    
  },
  glassCard: {
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "rgba(255, 222, 222, 1)",
    padding: 20,
    width: "100%",
    maxWidth: 400,
    zIndex: 10,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 100,
    marginVertical: 20,
    borderWidth: 3,
    borderColor: "#1e3a8a",
    alignSelf: "center",
  },
  title: {
    fontSize: 22,
    fontFamily: "Nunito-Bold",
    marginBottom: 15,
    color: "#FFFFFF",
    textAlign: "center",
  },
  name: {
    fontSize: 20,
    fontFamily: "Nunito-Bold",
    marginBottom: 10,
    color: "#FFFFFF",
    textAlign: "center",
  },
  paragraph: {
    fontSize: 16,
    fontFamily: "Nunito-Regular",
    textAlign: "justify",
    marginBottom: 15,
    color: "#FFFFFF",
    lineHeight: 22,
  },
  mini: {
    fontSize: 13,
    fontFamily: "Nunito-Light",
    marginTop: 16,
    color: "#FFFFFF",
    textAlign: "center",
    opacity: 0.8,
  },
  songButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#1e3a8a",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "rgba(0,119,255,0.08)",
  },
  songText: {
    fontSize: 15,
    fontFamily: "Nunito-Regular",
    color: "#BBD2FF",
    textAlign: "center",
  },
});
