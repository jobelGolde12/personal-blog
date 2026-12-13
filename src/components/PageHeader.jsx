export default function PageHeader({ title, lead, children }) {
  return (
    <header className="wrap page-header">
      <h1 className="display">{title}</h1>
      {lead && <p className="lead mt-5">{lead}</p>}
      {children}
    </header>
  );
}