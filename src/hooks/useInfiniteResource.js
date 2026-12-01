import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchResource } from "../api/resourceApi";

const PAGE_SIZE = 15;

export default function useInfiniteResource(resource) {
	return useInfiniteQuery({
		queryKey: [resource],
		queryFn: ({ pageParam }) =>
			fetchResource(resource, { pageParam, pageSize: PAGE_SIZE }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) => {
			if (lastPage.length < PAGE_SIZE) return undefined;

			return allPages.length + 1;
		},
	});
}
