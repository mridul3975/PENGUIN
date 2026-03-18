const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export async function apiClient(path: string, options: RequestInit = {}) {
	if (!SERVER_URL) {
		throw new Error(
			"VITE_SERVER_URL is not defined in the environment variables.",
		);
	}

	const url = `${SERVER_URL}${path}`;
	return fetch(url, {
		...options,
		headers: {
			"Content-Type": "application/json",
			...options.headers,
		},
		credentials: "include",
	});
}
