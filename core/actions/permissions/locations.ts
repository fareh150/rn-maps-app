import { PermissionStatus } from '@/infrastructure/interfaces/location';
import * as Location from 'expo-location';

// pedir permisos de localizacion
export const requestLocationPermission = async (): Promise<PermissionStatus> =>
{
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted')
    {
        // TODO: pedir manualPermissionRequest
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
    //TODO: lanzar ajustes de app
}

