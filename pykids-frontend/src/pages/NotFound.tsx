import { Link } from "react-router-dom";
import Mascot from "../components/Mascot";

export default function NotFound() {
  return (
    <div className="wrap notfound-shell">
      <p className="notfound-code">404</p>
      <Mascot message="Even I couldn't find this one!" mood="confused" size="sm" />
      <h1 style={{ marginTop: 24 }}>Oops! This page wandered off.</h1>
      <p>Let's get you back to something fun.</p>
      <Link to="/" className="btn btn-primary">
        Let's go home!
      </Link>
    </div>
  );
}
