import { usePocemonsQuery } from "../../store/pocemons-store";
import styles from "./pokemon.module.css";

export const Pokemons = () => {
  const { data, isLoading, isError } = usePocemonsQuery();

  if (isLoading) {
    return <h1 className={styles.status}>Loading...</h1>;
  }

  if (isError) {
    return <h1 className={styles.status}>Pokemon not found</h1>;
  }

  return (
    <div className={styles.grid}>
      {data.map((pokemon) => (
        <article className={styles.card} key={pokemon.name}>
          <div className={styles.imageWrap}>
            <img
              className={styles.image}
              src={pokemon.image}
              alt={pokemon.name}
            />
          </div>
          <h2 className={styles.name}>{pokemon.name}</h2>
        </article>
      ))}
    </div>
  );
};
