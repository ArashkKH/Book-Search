import PageHeader from "@/components/PageHeader";
import { useRouter } from "next/router";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";

export default function Home() {
	const router = useRouter();

	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({});

	function submitProcess(data) {
		router.push({
			pathname: "/books",
			query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== "")),
		});
	}

	return (
		<>
			<PageHeader
				text={`Search for Books`}
				subtext={"Browse the extensive collection of books available on openlibrary.org."}
			/>

			<Form onSubmit={handleSubmit(submitProcess)}>
				<Row>
					<Col xs={12}>
						<Form.Group controlId="formAuthor" className="mb-3">
							<Form.Label>Author</Form.Label>
							<Form.Control
								isInvalid={!!errors?.author}
								type="text"
								placeholder="Enter author"
								{...register("author", { required: "Author is Required" })}
							/>
							{errors?.author && (
								<Form.Control.Feedback type="invalid">
									{errors.author.message}
								</Form.Control.Feedback>
							)}
						</Form.Group>
					</Col>
				</Row>
				<Row>
					<Col lg={6}>
						<Form.Group controlId="formTitle" className="mb-3">
							<Form.Label>Title</Form.Label>
							<Form.Control
								type="text"
								placeholder="Enter title"
								{...register("title")}
							/>
						</Form.Group>
					</Col>
					<Col lg={6}>
						<Form.Group controlId="formSubject" className="mb-3">
							<Form.Label>Subject (contains)</Form.Label>
							<Form.Control
								type="text"
								placeholder="Enter subject keyword"
								{...register("subject")}
							/>
						</Form.Group>
					</Col>
				</Row>
				<Row className="mb-4">
					<Col lg={6}>
						<Form.Group controlId="formLanguage" className="mb-3">
							<Form.Label>Language Code</Form.Label>
							<Form.Control
								type="text"
								placeholder="Enter language code (e.g. eng)"
								maxLength="3"
								isInvalid={!!errors?.language}
								{...register("language", {
									maxLength: {
										value: 3,
										message:
											"Use the short form of the language like eng, fr, etc...",
									},
								})}
							/>
							{errors?.language && (
								<Form.Control.Feedback type="invalid">
									{errors.language.message}
								</Form.Control.Feedback>
							)}
						</Form.Group>
					</Col>
					<Col lg={6}>
						<Form.Group controlId="formPublishYear" className="mb-3">
							<Form.Label>First Published (Year)</Form.Label>
							<Form.Control
								isInvalid={!!errors.first_publish_year}
								type="number"
								placeholder="Enter published year"
								{...register("first_publish_year", {
									max: {
										value: new Date().getFullYear(),
										message: "Are you looking for a Book in future?",
									},
								})}
							/>
							{errors?.first_publish_year && (
								<Form.Control.Feedback type="invalid">
									{errors.first_publish_year.message}
								</Form.Control.Feedback>
							)}
						</Form.Group>
					</Col>
				</Row>
				<Row className="mb-3">
					<Col xs={12}>
						<Button variant="primary" type="submit" className="w-100 py-3 fs-5">
							Search
						</Button>
					</Col>
				</Row>
			</Form>
		</>
	);
}
