const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.song.createMany({
    data: [
      {
        title: 'Example Song',
        artist: 'Artista Exemplo',
        chordText: `[Intro]
G  D  Em  C

[Verse]
G        D
When I look at you...
C`,
        tabText: `e|----------------|
B|----------------|
G|--0--0--0-------|
D|--0--0--0--2----|
A|--2--2--2--2----|
E|--3--3--3--0----|`,
        key: 'G'
      },
      {
        title: 'Outra Musica',
        artist: 'Banda Teste',
        chordText: `[Intro]
Am  F  C  G

[Chorus]
Am      F
Oh yeah...
C`,
        tabText: `e|----------------|
B|----------------|
G|--5--5--5-------|
D|--5--5--5--7----|
A|--3--3--3--7----|
E|-----------5----|`,
        key: 'Am'
      }
    ]
  })
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
