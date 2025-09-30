import useSWR from 'swr'
import SongCard from '../components/SongCard'

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Home() {
  const { data: songs } = useSWR('/api/songs', fetcher, { fallbackData: [] })

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Music Tabs Prototype</h1>
      <div className="grid gap-3">
        {songs.map(s => <SongCard key={s.id} song={s} />)}
      </div>
    </div>
  )
}
