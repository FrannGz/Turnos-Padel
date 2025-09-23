import React from 'react'

const cardsData = [
  {
    title: 'LAVALLE\nCENTER',
    address: 'SAN NICOLAS 965',
  },
  {
    title: 'LAVALLE\nVIEJO',
    address: 'LAVALLE 1546',
  },
  {
    title: 'LAVALLE\nABASTO',
    address: 'LAPRIDA 2156',
  },
]

const Cards = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {cardsData.map((card, idx) => (
        <div
          key={idx}
          className="bg-[#083560]/80 rounded-lg w-[420px] h-[240px] flex flex-col justify-between p-6 transition-transform duration-350 hover:scale-105 cursor-pointer"
        >
          <div>
            <h2 className="text-white text-2xl font-bold tracking-widest leading-tight whitespace-pre-line">
              {card.title}
            </h2>
          </div>
          <div className="flex justify-end">
            <span className="text-white font-bold tracking-widest text-sm">
              {card.address}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Cards
