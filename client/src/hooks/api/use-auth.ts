import { useState } from "react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

export function useAuth() {
	return {
		login: useLogin(),
		signup: useSignup(),
		logout: useLogout(),
		me: useMe(),
	};
}

export type UserProfile = {
	id: number;
	name: string;
	email: string;
	age: number;
	role: string;
};

export type MeResponse =
	| {
			status: "success";
			data: UserProfile;
	  }
	| {
			status: "error";
			message: string;
			error: {
				data: Record<string, string>;
				type: string;
			};
	  };

export async function fetchMe() {
	const res = await apiClient(`/user/me`, {
		method: "GET",
		credentials: "include",
	});

	const parsedRes = (await res.json()) as MeResponse;

	if (!res.ok || parsedRes.status !== "success") {
		const errorMessage =
			"message" in parsedRes ? parsedRes.message : "Unauthorized";
		throw new Error(errorMessage);
	}

	return parsedRes.data;
}

export type LoginInput = {
	email: string;
	password: string;
};

type LoginSuccessData = undefined;

export type LoginResponse =
	| {
			status: "success";
			data: LoginSuccessData;
	  }
	| {
			status: "error";
			message: string;
			error: {
				data: Record<string, string>;
				type: string;
			};
	  };

export function useLogin() {
	const [data, setData] = useState<LoginSuccessData | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<null | string>(null);

	async function execute(input: LoginInput) {
		setIsLoading(true);

		const res = await apiClient(`/user/login`, {
			method: "POST",
			body: JSON.stringify(input),
			credentials: "include",
		});

		const parsedRes = await res.json();

		if (parsedRes.status !== "success") {
			setIsLoading(false);
			toast.error(parsedRes.message, {
				action: {
					label: "Retry",
					onClick: () => execute(input),
				},
			});
			setError(parsedRes.message);
			throw new Error(parsedRes.message);
		}

		setData(parsedRes.data);
		setIsLoading(false);
		toast.success("Login successful");
	}

	return {
		data,
		execute,
		isLoading,
		error,
	};
}

export type SignupInput = {
	name: string;
	email: string;
	password: string;
	age: number;
};

type SignupSuccessData = {
	id: number;
	name: string;
	email: string;
	role: string;
};
export type SignupResponse =
	| {
			status: "success";
			data: SignupSuccessData;
	  }
	| {
			status: "error";
			message: string;
			error: {
				data: Record<string, string>;
				type: string;
			};
	  };

export function useSignup() {
	const [data, setData] = useState<SignupSuccessData | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<null | string>(null);

	async function execute(input: SignupInput) {
		setIsLoading(true);

		const res = await apiClient(`/user/signup`, {
			method: "POST",
			body: JSON.stringify(input),
		});

		const parsedRes = (await res.json()) as SignupResponse;

		if (parsedRes.status !== "success") {
			setIsLoading(false);
			toast.error(parsedRes.message, {
				action: {
					label: "Retry",
					onClick: () => execute(input),
				},
			});
			setError(parsedRes.message);
			throw new Error(parsedRes.message);
		}

		setData(parsedRes.data);
		setIsLoading(false);
		toast.success("Signup successful");
	}

	return {
		data,
		execute,
		isLoading,
		error,
	};
}

export function useLogout() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<null | string>(null);

	async function execute() {
		setIsLoading(true);

		const res = await apiClient(`/user/logout`, {
			method: "POST",
			credentials: "include",
		});

		if (!res.ok) {
			const parsedRes = await res.json();
			setIsLoading(false);
			toast.error(parsedRes.message || "Logout failed", {
				action: {
					label: "Retry",
					onClick: () => execute(),
				},
			});
			setError(parsedRes.message || "Logout failed");
			throw new Error(parsedRes.message || "Logout failed");
		}

		setIsLoading(false);
		toast.success("Logout successful");
	}

	return {
		execute,
		isLoading,
		error,
	};
}

export function useMe() {
	const [data, setData] = useState<UserProfile | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<null | string>(null);

	async function execute() {
		setIsLoading(true);

		try {
			const me = await fetchMe();
			setData(me);
			setError(null);
			setIsLoading(false);
			return me;
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : "Unauthorized";
			setIsLoading(false);
			setError(errorMessage);
			setData(null);
			throw new Error(errorMessage);
		}
	}

	return {
		data,
		execute,
		isLoading,
		error,
	};
}
