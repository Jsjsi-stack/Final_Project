import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Referral() {
    const insets = useSafeAreaInsets()
    return(
        <View style={{backgroundColor: "black", height: "100%"}}>
            <StatusBar style='light' />
            <ScrollView>
                <View>
                    <Text></Text>
                    <Text></Text>
                </View>
                <View>
                    
                </View>
            </ScrollView>
            
        </View>
    )
}