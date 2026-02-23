import Header from "./components/Header"
import Entry from "./components/Entry"
import travelData from "./data"

export default function App() {
  const entires = travelData.map((entry) => {
    return <Entry 
                key={entry.id} 
                {...entry} />
  })
  return (
    <>
      <Header />
      {entires}
    </>
  )
}