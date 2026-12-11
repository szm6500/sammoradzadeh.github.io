export default function MethodPills({ methods }) {
  return (
    <div className="method-pills">
      {methods.map((method) => (
        <span className="method-pill" key={method}>
          {method}
        </span>
      ))}
    </div>
  );
}
