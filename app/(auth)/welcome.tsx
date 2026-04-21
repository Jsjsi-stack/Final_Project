import { BetaText } from '@/components/betaText';
import { ChatBubble } from '@/components/chatbutton';
import { XendColors } from '@/constants/xend-theme';
import { AntDesign, Feather, FontAwesome, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter()
  const buttonStyle = ({pressed}: any) => ({
  backgroundColor: XendColors.backgroundElevated,
  borderRadius: 25,
  opacity: pressed ? 0.7 : 1,
  width: 400,
  padding: 3, 
  borderWidth: 1,
  borderColor: "blue",
  margin: 3.5,
  marginBottom: 10
});
  return (
    <View style={styles.view_}>
      <ChatBubble />
      <Image source={require("@/assets/images/IMG-20250321-WA0016.jpg")} 
        style={
          {height: 160,
           width: 160, 
           borderRadius: "50%", 
           marginTop: 20}} 
      />
      <View style={styles.inner_view}>
        <BetaText font_Size='big' font_Weight='large' style={{fontFamily: "Britannic Bold"}}>Welcome to the</BetaText>
        <BetaText font_Size='big' font_Weight='large' style={{fontFamily: "Britannic Bold"}}>Future of finance</BetaText>
        <BetaText font_Size='small' font_Weight='large'>to get started create an account, if you already have an account we will log you in</BetaText>
      </View>

      <View style={styles.inner_view}>
        <Pressable style={styles.email} onPress={() => router.push("/(auth)/email")}>
          <BetaText font_Size='medium' font_Weight='large'><Feather name='mail' size={20} color={"white"}/> Continue with Email</BetaText>
        </Pressable>

        <Pressable style={buttonStyle}>
          <BetaText font_Size='medium' font_Weight='large'><AntDesign name='google' size={20} color={"Blue"}/> Continue with Google</BetaText>
        </Pressable>

        <Pressable style={buttonStyle}>
          <BetaText font_Size='medium' font_Weight='large'><FontAwesome name='apple' size={20} color={"white"}/> Continue with Apple</BetaText>
        </Pressable>
      </View>
      
      <View style={styles.inner_view}>
        <View style={styles.flex}>
          <Ionicons name="shield-checkmark" size={24} color="green" />
          <BetaText font_Size='small' font_Weight='small'>credit to emrancis</BetaText>
          <Pressable style={({ pressed }) => [
                                              styles.button,
                                              { opacity: pressed ? 0.7 : 1 }
                                             ]} 
                     ><Text>..Saga</Text></Pressable>
        </View>
        <BetaText font_Size='small' font_Weight='small'>Created by</BetaText>
        <BetaText font_Size='medium' font_Weight='small'>Eloike Anthony C</BetaText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  view_:{
    textAlign: "center",
    height: "100%",
    width: "100%",
    alignItems: "center",
    backgroundColor: XendColors.background,
    color: "white"
  },

  inner_view: {
    margin: 10,
    padding: 5,
    justifyContent: "space-between",
    alignItems: "center"
  },

  lil_text:{
    fontSize: 5,
    fontFamily: "TimesNewRoman"
  },

  flex: {
    flexDirection: "row"
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 5,
    borderRadius: 10,
    alignItems: "center",
  },

  email: {
    backgroundColor: XendColors.primaryBlueAlt,
    borderRadius: 25,
    width: 400,
    padding: 3, 
    borderWidth: 1,
    borderColor: "blue",
    margin: 3.5,
    marginBottom: 10
  }

})


