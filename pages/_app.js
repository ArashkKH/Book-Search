import Layout from "@/components/Layout";
import { SWRConfig } from "swr";
import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";

const fetcher = async (...args) => {
	const response = await fetch(...args);
	if (!response.ok) {
		throw new Error(`Request failed with status: ${response.status}`);
	}
	return response.json();
};

export default function App({ Component, pageProps }) {
	return (
		<SWRConfig value={{ fetcher }}>
			<Layout>
				<main style={{ paddingBlockEnd: 16 }}>
					<Component {...pageProps} />
				</main>
			</Layout>
		</SWRConfig>
	);
}
