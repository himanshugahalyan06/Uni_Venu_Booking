import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Booking } from "@shared/schema";

export function useBookings() {
    return useQuery<Booking[]>({
        queryKey: ["/api/bookings"],
        queryFn: async () => {
            const res = await fetch("/api/bookings", { credentials: "include" });
            if (!res.ok) throw new Error("Failed to fetch bookings");
            return res.json();
        },
        staleTime: 30 * 1000, // 30 seconds
    });
}

export function useCancelBooking() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            await apiRequest("DELETE", `/api/bookings/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
        },
    });
}

export type { Booking };
