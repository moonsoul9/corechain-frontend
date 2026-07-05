"use client"
import react from "react"
import Image from "next/image"
import Marquee from "react-fast-marquee"

interface Coin {
  id: string
  name: string
  symbol: string
  image: string
  current_price: number
  price_change_percentage_24h: number
}

const MarqueeComponent = () => {
  const [coins, setCoins] = react.useState<Coin[]>([])

  const skeletonWidths = ["w-8", "w-12", "w-10", "w-14", "w-9", "w-11"]
  const fetchCoins = async () => {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      )
      const data = await response.json()
      setCoins(data)
    } catch (error) {
      console.error("Error fetching coins:", error)
    }
  }

  react.useEffect(() => {
    fetchCoins()

    const interval = setInterval(fetchCoins, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed top-20 left-0 right-0 z-40 w-full overflow-hidden border-b border-zinc-800 bg-[#030d08]/80 backdrop-blur-md text-white ">
      <Marquee speed={35} gradient={false}>
        {coins.length === 0
          ? Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="mx-6 flex animate-pulse items-center gap-3 py-2"
              >
                <div className="shimmer h-5 w-5 rounded-full" />
                <div className="shimmer h-4 w-10 rounded" />
                <div className="shimmer h-4 w-20 rounded" />
                <div className="shimmer h-4 w-12 rounded" />
                <div
                  className={`h-4 ${skeletonWidths[index % skeletonWidths.length]} rounded bg-zinc-700`}
                />
              </div>
            ))
          : coins.map((coin) => (
              <div key={coin.id} className="mx-6 flex items-center gap-3 py-2 text-lg">
                <Image
                  src={coin.image}
                  alt={coin.name}
                  width={20}
                  height={20}
                />

                <span className="font-medium uppercase">{coin.symbol}</span>

                <span className="text-gray-300 text-[16px]">
                  $
                  {coin.current_price.toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                  })}
                </span>

                <span
                  className={`font-semibold ${
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {coin.price_change_percentage_24h >= 0 ? "+" : ""}
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </div>
            ))}
      </Marquee>
    </div>
  )
}

export default MarqueeComponent
