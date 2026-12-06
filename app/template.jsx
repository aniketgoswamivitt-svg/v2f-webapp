import Motion from "../components/Motion";

// Re-mounts on every page change, so each page fades in and gets its own scroll reveals.
export default function Template({ children }) {
  return (
    <div className="page-enter">
      {children}
      <Motion />
    </div>
  );
}
