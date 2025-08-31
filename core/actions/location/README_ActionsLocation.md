# ⚡ Actions de Localización

Funciones reutilizables para obtener y escuchar la ubicación del usuario usando `expo-location`.

## Funciones

### Obtener ubicación actual
```ts
import { getCurrentLocation } from './location';

const location = await getCurrentLocation();
// location: { latitude: number, longitude: number }
```

### Escuchar cambios de posición
```ts
import { watchCurrentPosition } from './location';

const subscription = watchCurrentPosition((location) => {
  // location: { latitude, longitude }
});

// Para detener la escucha:
// subscription.remove();
```

## Requisitos
- Permisos de ubicación concedidos.
- Instalar `expo-location`.
