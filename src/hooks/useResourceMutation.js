import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	deleteResource,
	patchResource,
	postResource,
} from "../api/resourceApi";

const useResourceMutations = (resource) => {
	const queryClient = useQueryClient();
	const invalidate = () =>
		queryClient.invalidateQueries({ queryKey: [resource] });

	const postMutation = useMutation({
		mutationFn: (data) => postResource(resource, data),
		onSuccess: invalidate,
	});

	const patchMutation = useMutation({
		mutationFn: ({ data, id }) =>
			patchResource(resource, { paramId: id, newData: data }),
		onSuccess: invalidate,
	});

	const deleteMutation = useMutation({
		mutationFn: (id) => deleteResource({ resource, id }),
		onSuccess: invalidate,
	});

	const isSaving =
		postMutation.isPending ||
		patchMutation.isPending ||
		deleteMutation.isPending;

	return { postMutation, patchMutation, deleteMutation, isSaving };
};

export default useResourceMutations;
