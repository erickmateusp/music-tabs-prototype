export default function SongCard({ song }) {
  return (
    <a href={`/song/${song.id}`} className="block p-4 border rounded hover:shadow">
      <h3 className="font-semibold">{song.title}</h3>
      <p className="text-sm text-zinc-600">{song.artist}</p>
    </a>
  )
}
