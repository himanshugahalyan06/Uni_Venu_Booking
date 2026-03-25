import { useQuery } from "@tanstack/react-query";
import { Venue } from "@shared/schema";

export function useVenues() {
    return useQuery<Venue[]>({
        queryKey: ["/api/venues"],
    });
}
