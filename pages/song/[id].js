import { useRouter } from 'next/router'
import useSWR from 'swr'
import dynamic from 'next/dynamic'

const fetcher = (url) => fetch(url).then(r=>r.json())
const ChordTransposer = dynamic(() => import('../../components/ChordTransposer'), { ssr: false })

export default function SongPage() {
  const router = useRouter()
  const { id } = router.query
  const { data: song } = useSWR(id ? `/api/songs/${id}` : null, fetcher)
  if(!song) return <div className="p-6">Carregando...</div>

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold">{song.title}</h1>
      <p className="text-sm text-zinc-600">{song.artist} • Tom: {song.key}</p>

      <section className="mt-6">
        <h2 className="font-semibold">Cifras</h2>
        <ChordTransposer text={song.chordText} />
      </section>

      <section className="mt-6">
        <h2 className="font-semibold">Tablatura</h2>
        <pre className="bg-zinc-50 p-3 rounded whitespace-pre">{song.tabText}</pre>
      </section>
    </div>
  )
}
