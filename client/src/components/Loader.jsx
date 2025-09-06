import "../styles/loader.css";

export default function Loader({ size = 8 }) {
  return (
    <div className="loader-container flex items-center justify-center p-4">
      <div className="loader"></div>
    </div>
  );
}
