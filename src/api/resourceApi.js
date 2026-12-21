import axios from "axios";

const axiosInstance = axios.create({
	timeout: 10000,
});

axiosInstance.interceptors.response.use(
	(response) => response,
	(error) => {
		error.message = error.response?.data?.message || error.message;
		error.code = error.response?.data?.code || error.code;
		return Promise.reject(error);
	},
);

const getEndpoint = (resource) => {
	if (resource === "duties") return "/duties";
	if (resource === "soldiers") return "/soldiers";

	throw new Error(`Unknown resource: ${resource}`);
};

export const fetchResource = async (
	resource,
	{ pageParam = 1, pageSize, name, sortBy, sortOrder = "asc" },
) => {
	const endpoint = getEndpoint(resource);

	const response = await axiosInstance.get(endpoint, {
		params: {
			page: pageParam,
			limit: pageSize,
			...(name?.trim() && { name: name.trim() }),
			...(sortBy && { sortBy, sortOrder }),
		},
	});

	return response.data;
};

export const fetchAllDuties = async () => {
	const response = await fetch(`/duties`);

	if (!response.ok) throw new Error("Network response was not ok");

	return response.json();
};

export const postResource = async (resource, data) => {
	const endpoint = getEndpoint(resource);

	const response = await axiosInstance.post(endpoint, data);

	return response.data;
};

export const deleteResource = async ({ resource, id }) => {
	const endpoint = getEndpoint(resource);
	const response = await axiosInstance.delete(`${endpoint}/${id}`);
	return response.data;
};

export const putResource = async (resource, { paramId, newData }) => {
	const endpoint = getEndpoint(resource);
	const response = await axiosInstance.put(`${endpoint}/${paramId}`, newData);
	return response.data;
};
