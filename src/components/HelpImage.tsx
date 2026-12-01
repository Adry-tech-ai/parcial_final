import { View, Text } from 'react-native'
import { StyleSheet } from 'react-native'
import { Image } from 'react-native'


const HelpImage = () => {
  return (
    <View>
      <Image source={require("@/assets/images/Help Image.svg")} style={styles.imagencita}/>
    </View>
  )
}

export default HelpImage

const styles = StyleSheet.create({
    imagencita: {
        width: 360,
        height: 360,
    }
})