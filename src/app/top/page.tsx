import { listTopExcuses } from "@/lib/excuses";
import ExcuseCard from "../ExcuseCard";

// La page lit la base à chaque requête : elle ne doit pas être générée au build.
export const dynamic = "force-dynamic";

/** F4 (bonus) : les 10 excuses les plus votées, avec leur rang. */
export default async function TopPage() {
  const excuses = await listTopExcuses();

  return (
    <>
      <h1>Top 10 des excuses</h1>

      {excuses.length === 0 ? (
        <p className="empty">Aucune excuse pour le moment.</p>
      ) : (
        excuses.map((excuse, index) => (
          <ExcuseCard key={excuse.id} excuse={excuse} rank={index + 1} />
        ))
      )}
    </>
  );
}
