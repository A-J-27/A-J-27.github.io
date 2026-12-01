import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="section-wrap content-section">
      <p className="mono accent-text">404 / A LITTLE OFF THE PATH</p>
      <h1 className="text-5xl my-7">Nothing here. Yet.</h1>
      <p className="mb-7">Let’s get you back to the good stuff.</p>
      <Link to="/" className="button button-primary">
        Back to the portfolio
      </Link>
    </div>
  )
}
