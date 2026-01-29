import { useParams, Navigate } from "react-router-dom";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { GameDetail } from "@/components/game-detail";
import { getGame } from "@/lib/games";
import { Helmet } from "react-helmet-async";

export default function GamePage() {
  const { id } = useParams<{ id: string }>();
  const game = id ? getGame(id) : undefined;

  if (!game) {
    return <Navigate to="/404" replace />; // Or custom Not Found UI
  }

  return (
    <main>
      <Helmet>
        <title>{`${game.title} | Waterfall`}</title>
        <meta name="description" content={game.description} />
      </Helmet>
      <Navigation />
      <GameDetail game={game} />
      <Footer />
    </main>
  );
}
