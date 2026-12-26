import { href } from '../lib/href';

// `steps` are [label, path] pairs. The page itself comes last and is not a link.
export default function Crumbs({ steps = [], here }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {[['Home', '/'], ...steps].map(([label, path]) => (
          <li key={path}>
            <a href={href(path)}>{label}</a>
          </li>
        ))}
        <li aria-current="page">{here}</li>
      </ol>
    </nav>
  );
}
