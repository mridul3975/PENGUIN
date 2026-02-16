import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "./components/ui/card";

function App() {
	const [response, setResponse] = useState(null);

	const SERVER_URL = import.meta.env.VITE_SERVER_URL as string;
	if (!SERVER_URL)
		throw new Error(
			"VITE_SERVER_URL is not defined in the environment variables.",
		);

	function testSignup() {
		fetch(`${SERVER_URL}/user/signup`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name: "test",
				email: "test9@gmail.com",
				password: "123456",
				age: 24,
			}),
			credentials: "omit",
		})
			.then((res) => res.json())
			.then((data) => setResponse(data))
			.catch((err) => setResponse(err));
	}

	function testlogin() {
		fetch(`${SERVER_URL}/user/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				email: "test9@gmail.com",
				password: "123456",
			}),
			credentials: "include",
		})
			.then((res) => res.json())
			.then((data) => setResponse(data))
			.catch((err) => setResponse(err));
	}

	function testGetuser() {
		fetch(`${SERVER_URL}/user`, {
			method: "GET",
			credentials: "include",
		})
			.then((res) => res.json())
			.then((data) => setResponse(data))
			.catch((err) => setResponse(err));
	}

	return (
		<div className="bg-background flex flex-col items-center justify-center min-h-screen p-8">
			<Card>
				<CardHeader>
					<CardTitle>API Tester</CardTitle>
					<CardDescription>Test our API endpoints</CardDescription>
				</CardHeader>
				<CardContent className="flex gap-4">
					<Button onClick={testSignup}> Sign up</Button>
					<Button onClick={testlogin}> Login </Button>	
					<Button onClick={testGetuser}>Get Users</Button>
				</CardContent>
				<CardFooter className="max-w-xl">
					{response && JSON.stringify(response, null, 2)}
				</CardFooter>
			</Card>
		</div>
	);
}

export default App;
