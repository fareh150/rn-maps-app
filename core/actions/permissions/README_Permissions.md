# 🔒 Permisos de Ubicación

Funciones y ejemplos para solicitar, verificar y gestionar permisos de ubicación en apps Expo/React Native.

## Funciones principales

### Solicitar permiso
```ts
import { requestLocationPermission } from './locations';

const status = await requestLocationPermission();
// status: 'granted' | 'denied'
```

### Verificar permiso
```ts
import { checkLocationPermission } from './locations';

const status = await checkLocationPermission();
```

### Abrir ajustes manualmente
```ts
import { manualPermissionRequest } from './locations';

await manualPermissionRequest();
```

## Pantalla de ejemplo
```tsx
import PermissionsScreen from '@/app/permissions';

<PermissionsScreen />
```

Muestra un botón para solicitar permisos y el estado actual.
