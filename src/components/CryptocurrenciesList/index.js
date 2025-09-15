// Write your JS code here
import CryptocurrencyItem from '../CryptocurrencyItem'
import './index.css'

const CryptocurrenciesList = props => {
  const {cryptoData} = props

  return (
    <div className="crypto-list-bg">
      <div className="table-header">
        <p className="table-header-title">Coin Type</p>
        <div className="table-header-values">
          <p className="table-header-title">USD</p>
          <p className="table-header-title">EURO</p>
        </div>
      </div>
      <ul className="crypto-list">
        {cryptoData.map(eachCrypto => (
          <CryptocurrencyItem key={eachCrypto.id} cryptoDetails={eachCrypto} />
        ))}
      </ul>
    </div>
  )
}

export default CryptocurrenciesList
