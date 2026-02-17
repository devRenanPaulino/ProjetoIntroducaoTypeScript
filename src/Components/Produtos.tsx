import React from "react";
import styles from './Produtos.module.css'
import { Link } from "react-router-dom";
import Head from "./Head";

type Produto = {
  id: string
  nome: string
  fotos: Foto[]
}

type Foto = {
  src: string
  titulo: string
}

const Produtos = () => {
  const [produtos, setProdutos] = React.useState<Produto[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchProdutos(url: string) {
      try {
        setLoading(true)
        const response = await fetch(url);
        const json = await response.json();
        setProdutos(json);
      } catch {
        setError('Um erro ocorreu')
      } finally {
        setLoading(false)
      }
    }
    fetchProdutos('https://ranekapi.origamid.dev/json/api/produto');
  }, []);

  if (loading) return <div className="loading"></div>;
  if (error) return <p>{error}</p>;
  if (produtos === null) return null;
  return (
    <section className={styles.produtos + ' animeLeft'}>
      <Head
        title={`Ranek | Produtos`}
        description={`Lista de produtos`}
      />
      {produtos.map((produto) => (
        <Link to={`produto/${produto.id}`} key={produto.id}>
          <img src={produto.fotos[0].src} alt={produto.fotos[0].titulo} />
          <h1 className={styles.nomes}>{produto.nome}</h1>
        </Link>
      ))}
    </section>
  );
};

export default Produtos;
