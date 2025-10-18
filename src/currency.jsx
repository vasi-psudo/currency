import { useEffect, useState } from "react";
import './apk.css'; 
import axios from "axios";
function Currencyconv(){
    const [Amount,setAmount]=useState('')
    const [FromCurrency,setFromCurrency]=useState('INR')
    const [ToCurrency,setToCurrency]=useState('USD')
    const [ConvertedAmount,setConvertedAmount]=useState('')    
    const [CurrencyList,setCurrencyList]=useState([])
    const [ExchangeRates,setExchangeRates]=useState({})

    // fetch exchange rates of all currencies 
       useEffect(()=>{
        const fetchRates=async()=>{
            try {
                const response=await axios.get('https://api.exchangerate-api.com/v4/latest/USD')
                 console.log("API response:", response.data); 
                setExchangeRates(response.data.rates)
                setCurrencyList(Object.keys(response.data.rates))
                console.log("Currency list:", Object.keys(response.data.rates)); 
            } catch (error) {
                console.error("Error fetching exchange rates:",error)
            }
        };
        fetchRates();
         },[])


    // handle conversion        
        const HandleConvert =()=>{
       if (Amount===''|| isNaN(Amount)){
        setConvertedAmount('')
        return
       }

         const rateFrom = ExchangeRates[FromCurrency]
         const rateTo = ExchangeRates[ToCurrency]

         console.log("Rate from:", rateFrom);
         console.log("Rate to:", rateTo);
       
         if(rateFrom && rateTo){
        const usdAmount = parseFloat(Amount) / rateFrom; 
        const result = usdAmount * rateTo;
        console.log("Converted result:", result);
        setConvertedAmount(`${result.toFixed(2)} ${ToCurrency}`);
       } else{
        setConvertedAmount('Conversion rate not available')
       }
    };
     
    return (
        <div id="converter" className="converter-container">
            <h2>Universal-currency converter</h2>

            <div className="converter-row">
                <label>AMOUNT:</label>
                <input type="number" 
                    value={Amount}
                    onChange={(e)=> setAmount(e.target.value)}
                    placeholder="Enter amount"
                />
            </div>
            <div className="converter-row">
                <label>FROM:</label>
                <select value={FromCurrency} onChange={(e)=> setFromCurrency(e.target.value)}>
                     {CurrencyList.map((currency)=>(
                        <option key={currency} value={currency}>{currency}</option>
                     ))}
                        </select>
            </div>
             <div className="converter-row">
                <label>To:</label>
                <select value={ToCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                   {CurrencyList.map((currency) => (
                    <option key={currency} value={currency}>{currency}</option> 
                     ))}
                 </select>
              </div>
              <button onClick={HandleConvert}>convert</button>
              <h3>convertedAmount:{ConvertedAmount}</h3>
        </div>
  );

}

  export default Currencyconv;

