import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteResource } from "../api/resourceApi";

export default function useDeleteResource(
	resource,
	{ onSuccess, onError } = {},
) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id) => deleteResource({ resource, id }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [resource] });
			onSuccess?.();
		},
		onError: (error) => {
			onError?.(error);
		},
	});
}
