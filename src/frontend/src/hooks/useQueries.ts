import { useMutation, useQuery } from "@tanstack/react-query";
import type { Review } from "../backend";
import { useActor } from "./useActor";

export function useGetReviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitReview() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      rating,
      reviewText,
    }: { name: string; rating: bigint; reviewText: string }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.submitReview(name, rating, reviewText);
    },
  });
}
