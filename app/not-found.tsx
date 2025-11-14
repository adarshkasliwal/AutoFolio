console.log("🟧 not-found.tsx FILE LOADED");

export default function NotFound() {
  console.log("🟧 NotFound COMPONENT EXECUTED");

  return (
    <div style={{ padding: 40 }}>
      <h1>404 - Not Found</h1>
      <p>The page you're looking for does not exist.</p>
    </div>
  );
}
