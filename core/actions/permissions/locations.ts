import { PermissionStatus } from '@/infrastructure/interfaces/location';
import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';

// pedir permisos de localizacion
export const requestLocationPermission = async (): Promise<PermissionStatus> =>
{
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted')
    {
        if (status === 'denied')
        {
            manualPermissionRequest();
        }
        return PermissionStatus.DENIED;
    }

    return PermissionStatus.GRANTED;
}

// verificar permisos de localizacion
export const checkLocationPermission = async () =>
{
    const { status } = await Location.getForegroundPermissionsAsync();
    switch (status)
    {
        case 'granted':
            return PermissionStatus.GRANTED;
        case 'denied':
            return PermissionStatus.DENIED;
        default:
            return PermissionStatus.UNDETERMINED;
    }
}

// abrir ajustes de la app para poner permisos manualmente
export const manualPermissionRequest = async () =>
{
    Alert.alert(
        'Permisos de ubicacion necesarios',
        'Para continuar debe habilitar los permisos de ubicacion en la configuracion de la app.',
        [
            {
                text: 'Abrir ajustes',
                onPress: () => {
                    // envia al usuario a la configuracion de la app
                    Linking.openSettings();
                }
            },
            {
                text: 'Cancelar',
                style: 'destructive'
            }
        ]
    )
}

