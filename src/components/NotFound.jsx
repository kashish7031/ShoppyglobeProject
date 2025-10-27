import React from 'react';
import { useLocation } from 'react-router-dom';

export default function NotFound() {
  const loc = useLocation();

  return (
    <div className="notfound">
      <h2>404 - Page not found</h2>
      <p>No match for <code>{loc.pathname}</code></p>
      <p>Please check the URL or return to <a href="/">home</a>.</p>
    </div>
  );
}
