import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteResource, postResource, putResource } from "../api/resourceApi";

const useResourceMutations = (resource) => {
	const queryClient = useQueryClient();
	const invalidate = () =>
		queryClient.invalidateQueries({ queryKey: [resource] });

	const postMutation = useMutation({
		mutationFn: (data) => postResource(resource, data),
		onSuccess: invalidate,
	});

	const putMutation = useMutation({
		mutationFn: ({ data, id }) =>
			putResource(resource, { paramId: id, newData: data }),
		onSuccess: invalidate,
	});

	const deleteMutation = useMutation({
		mutationFn: (id) => deleteResource({ resource, id }),
		onSuccess: invalidate,
	});

	const isMutating =
		postMutation.isPending || putMutation.isPending || deleteMutation.isPending;

	return { postMutation, putMutation, deleteMutation, isMutating };
};

export default useResourceMutations;
