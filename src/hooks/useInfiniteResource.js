import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchResource } from "../api/resourceApi";

const PAGE_SIZE = 15;

export default function useInfiniteResource(resource) {
	return useInfiniteQuery({
		queryKey: [resource],
		queryFn: ({ pageParam }) =>
			fetchResource(resource, { pageParam, pageSize: PAGE_SIZE }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) =>
			lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
	});
}
