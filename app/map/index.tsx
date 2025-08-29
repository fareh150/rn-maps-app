import CustomMap from '@/presentation/components/maps/CustomMap'
import { useLocationStore } from '@/presentation/store/useLocationStore'
import React, { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'


const MapScreen = () => {
const { lastKnownLocation, getLocation } = useLocationStore();

useEffect(() => {
  if (lastKnownLocation === null)
  {
    getLocation();
  }
}, [])

if (lastKnownLocation === null)
{
  return (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator />
  </View>
  )
}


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
