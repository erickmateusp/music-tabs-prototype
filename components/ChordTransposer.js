import { useState } from 'react'

const NOTES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']

function shiftChord(chord, semitones) {
  const m = chord.match(/^([A-G][#b]?)(.*)$/)
  if(!m) return chord
  let [_, root, rest] = m
  if(root.includes('b')){
    const flats = { 'Db':'C#','Eb':'D#','Gb':'F#','Ab':'G#','Bb':'A#' }
    root = flats[root] || root
  }
  let idx = NOTES.indexOf(root)
  if(idx === -1) return chord
  idx = (idx + semitones + 12) % 12
  return NOTES[idx] + rest
}

export default function ChordTransposer({ text }) {
  const [shift, setShift] = useState(0)

  function applyShift() {
    const lines = text.split('\n')
    return lines.map(line => {
      return line.split(/(\s+)/).map(tok => /^[A-G][#b]?/.test(tok) ? shiftChord(tok, shift) : tok).join('')
    }).join('\n')
  }

  return (
    <div>
      <div className="mb-2">
        <label>Transpor: </label>
        <button onClick={() => setShift(s => s-1)} className="px-2">-</button>
        <span className="px-2">{shift}</span>
        <button onClick={() => setShift(s => s+1)} className="px-2">+</button>
      </div>
      <pre className="whitespace-pre-wrap bg-zinc-50 p-3 rounded">{applyShift()}</pre>
    </div>
  )
}
