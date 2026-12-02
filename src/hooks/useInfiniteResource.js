import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchResource } from "../api/resourceApi";

const PAGE_SIZE = 15;

export default function useInfiniteResource(resource, name = "") {
	return useInfiniteQuery({
		queryKey: [resource, name.trim()],
		queryFn: ({ pageParam }) =>
			fetchResource(resource, { pageParam, pageSize: PAGE_SIZE, name }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) =>
			lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
	});
}
