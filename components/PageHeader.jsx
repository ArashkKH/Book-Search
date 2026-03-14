import { Card, Container } from "react-bootstrap";

export default function PageHeader({ text, subtext }) {
	return (
		<>
			<Container className="p-5 text-center bg-body-tertiary rounded-3">
				<h1 className="text-body-emphasis">{text}</h1>
				{subtext && <p className="col-lg-8 mx-auto fs-5 text-muted">{subtext}</p>}
			</Container>
			<br />
		</>
	);
}
