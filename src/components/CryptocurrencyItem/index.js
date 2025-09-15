// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {cryptoDetails} = props
  const {currencyName, usdValue, euroValue, currencyLogo} = cryptoDetails

  return (
    <li className="crypto-item">
      <div className="crypto-details">
        <img src={currencyLogo} alt={currencyName} className="crypto-logo" />
        <p className="crypto-name">{currencyName}</p>
      </div>
      <div className="crypto-values">
        <p className="crypto-value">{usdValue}</p>
        <p className="crypto-value">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
