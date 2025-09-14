import { useParams, Link } from "react-router-dom";

export const Sobre = () => {
  const { id } = useParams();

  return (
    <div className="container py-4">
      <h1>Sobre</h1>
      <p className="lead">Sobre selecionado: <strong>{id}</strong></p>
      <div className="mt-3">
        <Link to="/" className="btn btn-secondary">Voltar para Home</Link>
      </div>
    </div>
  );
};
