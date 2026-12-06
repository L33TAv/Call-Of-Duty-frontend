import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchResource, postResource } from "../api/resourceApi";

export default function useSaveResource(
	resource,
	{ onError, onSuccess, isEdit, id },
) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data) =>
			isEdit
				? patchResource(resource, { paramId: id, newData: data })
				: postResource(resource, data),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [resource] });
			onSuccess?.();
		},
		onError: (error) => {
			onError?.(error);
		},
	});
}
