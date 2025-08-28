import React from 'react'
import { StyleSheet, View } from 'react-native'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'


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
      >
        <Marker
          coordinate={{
            latitude: 40.377232,
            longitude: -3.776838,
          }}
          title="Metro de Aluche"
          description="Estación de metro Aluche"
        />
        <Marker
          coordinate={{
            latitude: 40.381820,
            longitude: -3.763215,
          }}
          title="aqui estoy"
          description="mi parque"
        />
      </MapView>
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