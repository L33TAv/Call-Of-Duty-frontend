import { useQuery } from "@tanstack/react-query";
import { fetchAllDuties } from "../api/resourceApi";

const useAllDuties = () => {    
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["duties", "locations"],
		queryFn: fetchAllDuties,
	});

	return { data, isLoading, isError, error };
};

export default useAllDuties;
