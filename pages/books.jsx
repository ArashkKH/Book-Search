import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import { Pagination, Table } from "react-bootstrap";
import Error from "next/error";
import PageHeader from "@/components/PageHeader";

export default function Books() {
	const [page, setPage] = useState(1);
	const router = useRouter();

	const queryEntries = useMemo(() => Object.entries(router.query), [router.query]);

	const querySummary = useMemo(
		() =>
			queryEntries.map(([key, value]) => {
				const queryValue = Array.isArray(value) ? value[0] : value;
				return `${key}: ${queryValue}`;
			}),
		[queryEntries],
	);

	const queryString = useMemo(() => {
		if (queryEntries.length === 0) {
			return "";
		}

		return queryEntries
			.map(([key, value]) => {
				const queryValue = Array.isArray(value) ? value[0] : value;
				return `${key}:${queryValue}`;
			})
			.join(" AND ");
	}, [queryEntries]);

	const { data, error } = useSWR(
		queryString
			? `https://openlibrary.org/search.json?q=${queryString}&page=${page}&limit=10`
			: null,
	);
	const books = data?.docs || [];

	const previous = () => {
		if (page > 1) {
			setPage(page - 1);
		}
	};

	const next = () => {
		setPage(page + 1);
	};

	if (error) {
		return <Error statusCode={404} />;
	}

	return (
		<>
			<PageHeader
				text="Search Results"
				subtext={querySummary.length > 0 ? querySummary.join(" | ") : "No search parameters."}
			/>
			<Table striped hover>
				<thead>
					<tr>
						<th>Title</th>
						<th>Published</th>
					</tr>
				</thead>
				<tbody>
					{books.length > 0 ? (
						books.map((book, index) => (
							<tr
								key={index}
								onClick={() => router.push(book.key)}
								style={{ cursor: "pointer" }}>
								<td>{book.title}</td>
								<td>{book.first_publish_year || "N/A"}</td>
							</tr>
						))
					) : (
						<tr>
							<td colSpan={2}>No books found.</td>
						</tr>
					)}
				</tbody>
			</Table>
			<Pagination>
				<Pagination.Prev onClick={previous} disabled={page === 1} />
				<Pagination.Item>{page}</Pagination.Item>
				<Pagination.Next onClick={next} disabled={books.length < 10} />
			</Pagination>
		</>
	);
}
