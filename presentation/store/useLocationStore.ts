import { getCurrentLocation, watchCurrentPosition } from '@/core/actions/location/location';
import { LatLng } from '@/infrastructure/interfaces/lat-lng';
import { LocationSubscription } from 'expo-location';
import { create } from 'zustand';


interface LocationState
{
    lastKnownLocation: LatLng | null;
    userLocationList: LatLng[];
    watchSubscriptionId: LocationSubscription | null;

    getLocation: () => Promise<LatLng>;
    watchLocation: () => void;
    clearWatchLocation: () => void;
}

export const useLocationStore = create<LocationState>()( (set, get) =>({
    lastKnownLocation: null,
    userLocationList: [],
    watchSubscriptionId: null,

    getLocation: async() =>
    {
        const location = await getCurrentLocation()
        set({ lastKnownLocation: location })
        return location
    },

    watchLocation: async() =>
    {
        const oldSubscription = get().watchSubscriptionId;
        if (oldSubscription)
        {
            get().clearWatchLocation();
        }

        const watchSubscription = await watchCurrentPosition(
            (LatLng) =>
            {
                set({
                    lastKnownLocation: LatLng,
                    userLocationList: [...get().userLocationList, LatLng]
                })
            }
        )
        set({ watchSubscriptionId: watchSubscription })
    },

    clearWatchLocation: () =>
    {
        const subscription = get().watchSubscriptionId;
        if (subscription !== null)
        {
            subscription.remove();
        }
    }
}))

