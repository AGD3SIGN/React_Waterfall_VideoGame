import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GameDetail } from "@/components/game-detail"
import { getGame, getAllGameIds } from "@/lib/games"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return getAllGameIds().map((id) => ({ id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const game = getGame(id)
  
  if (!game) {
    return {
      title: "Game Not Found | Waterfall",
    }
  }

  return {
    title: `${game.title} | Waterfall`,
    description: game.description,
  }
}

export default async function GamePage({ params }: Props) {
  const { id } = await params
  const game = getGame(id)

  if (!game) {
    notFound()
  }

  return (
    <main>
      <Navigation />
      <GameDetail game={game} />
      <Footer />
    </main>
  )
}
