import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="center-div">
        <h2>404</h2>
        <h3>Page Not Found</h3>
        <Link to="/home" style={{ textDecoration: 'none', color: '#FFF' }}>
          <button className="nf-btn center-block" type="button">
            <span>Back To Home</span>
          </button>
        </Link>
      </div>
    </div>
  );
}
