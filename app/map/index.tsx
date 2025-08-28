import React from 'react'
import { StyleSheet, View } from 'react-native'
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps'


const MapScreen = () => {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        // showsPointsOfInterest={false}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: 40.381820,
          longitude: -3.763215,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
      }}
      />
    </View>
  )
}

export default MapScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
    //backgroundColor: 'lightgray',
  }
})