import PageHeader from "@/components/PageHeader";
import BookDetails from "@/components/BookDetails";

const ABOUT_WORK_ID = "OL453657W";

export default function About({ book }) {
	return (
		<>
			<PageHeader text="About the Developer Arash Kheirollahi" subtext="Here is a text about me." />

				<p className="py-2 text-lg text-base-content/80">
					Hey, I&apos;m&nbsp;
				<a
					href="https://arashkh.com"
					className="text-primary underline"
					target="_blank"
					rel="noopener noreferrer">
					Arash
				</a>
				.
				<br />
					I&apos;m a Front-End Developer who moved to Canada from&nbsp;
				<a
					className="text-primary underline"
					href="https://en.wikipedia.org/wiki/Iran"
					target="_blank"
					rel="noopener noreferrer">
					Iran
				</a>
					. Currently, I&apos;m studying Computer Programming (CPP) at Seneca College in
				Toronto. I worked for 3 years as a Website and Front-End Developer. For
				someone who loves design and enjoys calculating and problem-solving, I find
				it the perfect role for me.
			</p>
			<p className="py-2 text-base text-base-content/70">
				Away from my keyboard, I enjoy exploring new hobbies, socializing, hiking,
				and going on long trail bicycle rides.
			</p>

			<BookDetails book={book} workId={ABOUT_WORK_ID} showFavouriteBtn={false} />
		</>
	);
}

export async function getStaticProps() {
	try {
		const response = await fetch(`https://openlibrary.org/works/${ABOUT_WORK_ID}.json`);

		if (!response.ok) {
			throw new Error(`Failed to fetch book: ${response.status}`);
		}

		const data = await response.json();

		return {
			props: {
				book: data,
			},
		};
	} catch (error) {
		console.error("Error fetching book:", error);
		return {
			props: {
				book: null,
			},
		};
	}
}
