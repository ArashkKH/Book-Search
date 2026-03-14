import useSWR from "swr";
import Error from "next/error";
import Link from "next/link";
import { Button, Card } from "react-bootstrap";

export default function BookCard({ workId }) {
	const { data, error, isLoading } = useSWR(
		workId ? `https://openlibrary.org/works/${workId}.json` : null,
	);

	if (isLoading) {
		return null;
	}

	if (error || !data) {
		return <Error statusCode={404} />;
	}

	return (
		<Card className="h-100">
			<Card.Img
				variant="top"
				onError={(event) => {
					event.target.onerror = null; // Remove the event handler to prevent infinite loop
					event.target.src =
						"https://placehold.co/400x600?text=Cover+Not+Available";
				}}
				className="img-fluid w-100"
				src={`https://covers.openlibrary.org/b/id/${data?.covers?.[0]}-M.jpg`}
				alt="Cover Image"
			/>
			<Card.Body className="d-flex flex-column">
				<Card.Title>{data?.title || ""}</Card.Title>
				<Card.Text>{data?.first_published_date || "N/A"}</Card.Text>
				<Button as={Link} href={`/works/${workId}`} variant="primary" className="mt-auto">
					View Book
				</Button>
			</Card.Body>
		</Card>
	);
}
