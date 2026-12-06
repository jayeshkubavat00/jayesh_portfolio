import Link from "next/link";
export default function NotFound(){return <section className="not-found section-wrap"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This page<br/><em>is unavailable.</em></h1><p>The address may have changed. Browse the project archive or return to the homepage.</p><Link className="button button-primary" href="/work">Browse projects ↗</Link></section>}
