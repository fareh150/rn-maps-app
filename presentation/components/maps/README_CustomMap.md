# 📍 CustomMap Component

Componente de mapa interactivo para React Native usando `react-native-maps` y Expo.

## Características
- Muestra la ubicación actual del usuario.
- Permite seguir automáticamente al usuario en el mapa.
- Dibuja la ruta recorrida (Polyline).
- Botones flotantes para alternar visibilidad de la ruta, seguimiento y centrar el mapa.

## Uso
```tsx
import CustomMap from './CustomMap';

<CustomMap
  initialLocation={{ latitude: 0, longitude: 0 }}
  showUserLocation={true}
/>
```

### Props
- `initialLocation`: `{ latitude: number, longitude: number }` (obligatorio)
- `showUserLocation`: `boolean` (opcional, default: `true`)

## Requisitos
- Permisos de ubicación activos.
- Store de ubicación implementado (`useLocationStore`).
