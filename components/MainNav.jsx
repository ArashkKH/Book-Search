import { Container, Nav, Navbar } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/router";

export default function MainNav() {
	const router = useRouter();
	const pages = {
		Home: {
			link: "/",
		},
		// Books: {
		// 	link: "/books",
		// },
		About: {
			link: "/about",
		},
		Favourites: {
			link: "/favourites",
		},
	};

	return (
		<>
			<Navbar expand="lg" className="bg-body-tertiary fixed-top">
				 <Container>
					<Navbar.Brand as={Link} href="/" >Arash Kheirollahi</Navbar.Brand>
					<Navbar.Toggle aria-controls="basic-navbar-nav" />
					<Navbar.Collapse id="basic-navbar-nav">
						<Nav className="me-auto">
							{Object.keys(pages).map((el) => {
								const isActive = router.pathname === pages[el].link;
								return (
									<Link key={el} href={pages[el].link} passHref legacyBehavior>
										<Nav.Link active={isActive}>{el}</Nav.Link>
									</Link>
								);
							})}
						</Nav>
					</Navbar.Collapse>
				</Container>
			</Navbar>
			<br />
			<br />
		</>
	);
}
