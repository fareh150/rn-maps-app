import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';

// Floating Action Button (FAB) component

interface Props
{
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    iconName: keyof typeof Ionicons.glyphMap;
    size?: number;
    iconColor?: string;
}

const FAB = ({ onPress, style, iconName, size = 35, iconColor = 'white' }: Props) => {
  return (
    <View style={[styles.btn, style]}>
      <TouchableOpacity onPress={onPress}>
        <Ionicons name={iconName} color={iconColor} size={size} />
      </TouchableOpacity>
    </View>
  )
}

export default FAB

const styles = StyleSheet.create({
    btn: {
        zIndex: 99,
        position: 'absolute',
        height: 50,
        width: 50,
        borderRadius: 30,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        shadowOpacity: 0.3,
        shadowOffset: {
            height: 0.27,
            width: 4.5
        },
        elevation: 5
    }
})