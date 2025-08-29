import CustomMap from '@/presentation/components/maps/CustomMap'
import React from 'react'
import { View } from 'react-native'


const MapScreen = () => {
  return (
    <View>
      <CustomMap
        initialLocation={{
          latitude: 40.381820,
          longitude: -3.763215,
        }}
      />
    </View>
  )
}

export default MapScreen
