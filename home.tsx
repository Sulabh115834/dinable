import { Link } from "react-router";

export const meta = () => [{ title: "Dinable | Restaurant accessibility in Connecticut" }];

export default function Home() {
  return (
    <>
      <h1>Know before you go.</h1>
      <p className="lead">Dinable helps you find Connecticut restaurants that fit your accessibility needs.</p>
      <p><Link className="button" to="/restaurants">Browse restaurants</Link></p>
      <h2>Our promises</h2>
      <ul>
        <li>Payment never changes a grade.</li>
        <li>Each location is assessed on its own.</li>
        <li>No assessment means no grade.</li>
      </ul>
    </>
  );
}
