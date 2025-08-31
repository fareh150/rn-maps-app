import { LatLng } from '@/infrastructure/interfaces/lat-lng';
import { useLocationStore } from '@/presentation/store/useLocationStore';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import MapView from 'react-native-maps';
import FAB from '../shared/FAB';

interface Props extends ViewProps
{
    showUserLocation?: boolean;
    initialLocation: LatLng;
}

const CustomMap = ({ showUserLocation = true, initialLocation, ... rest }: Props) => {

    const mapRef = useRef<MapView>(null)
    const [isFollowingUser, setIsFollowingUser] = useState(true)

    const { watchLocation, clearWatchLocation, lastKnownLocation } = useLocationStore()

    useEffect(() => {
        watchLocation();
      return () => {
        clearWatchLocation();
      }
    }, [])

    useEffect(() => {
        if (lastKnownLocation && isFollowingUser)
        {
            moveCameraToLocation(lastKnownLocation)
        }
    }, [lastKnownLocation, isFollowingUser])
    

    const moveCameraToLocation = (latLng: LatLng) =>
    {
        if (!mapRef.current) return;

        mapRef.current.animateCamera({
            center: latLng,
        })
    }
    

  return (
    <View {...rest}>
      <MapView
        ref={mapRef}
        onTouchStart={() => setIsFollowingUser(false)}
        showsUserLocation={showUserLocation}
        style={styles.map}
        initialRegion={{
          latitude: initialLocation.latitude,
          longitude: initialLocation.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
      }}
      />
      <FAB
        iconName='basketball-outline'
        onPress={() => {
          // Handle FAB press
        }}
        style={{
            bottom: 20,
            right: 20,
        }}
      />
    </View>
  )
}

export default CustomMap


const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
  }
})