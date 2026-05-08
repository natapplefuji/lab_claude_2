import { useParams } from 'react-router-dom'

export default function ChapterDetail() {
  const { slug } = useParams()
  return <h1>บทที่: {slug}</h1>
}
