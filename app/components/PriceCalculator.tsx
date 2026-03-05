'use client'

import { useState, useEffect } from 'react'
import { DollarSign, Calculator, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react'

interface BlueRateData {
  date: string
  buy: number
  sell: number
  average: number
  source: string
  lastUpdated: string
}

interface PriceCalculatorProps {
  basePriceARS: number
  initialBlueRate?: number
  showScenarios?: boolean
  showMonthlyPayments?: boolean
}

// Mock blue rate API - in production, replace with real API
const fetchBlueRate = async (): Promise<BlueRateData> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300))
  
  const mockRates = [
    { buy: 1245, sell: 1255, average: 1250 },
    { buy: 1250, sell: 1260, average: 1255 },
    { buy: 1235, sell: 1245, average: 1240 }
  ]
  
  const randomRate = mockRates[Math.floor(Math.random() * mockRates.length)]
  
  return {
    date: new Date().toISOString().split('T')[0],
    ...randomRate,
    source: 'Dólar Blue Argentina',
    lastUpdated: new Date().toLocaleTimeString('es-AR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }
}

// Historical blue rates for comparison
const historicalBlueRates = [
  { month: 'Ene 2024', rate: 980 },
  { month: 'Jun 2024', rate: 1150 },
  { month: 'Sep 2024', rate: 1200 },
  { month: 'Dic 2024', rate: 1220 },
  { month: 'Mar 2025', rate: 1240 },
  { month: 'Hoy', rate: 1250 }
]

export default function PriceCalculator({
  basePriceARS,
  initialBlueRate = 1250,
  showScenarios = true,
  showMonthlyPayments = true
}: PriceCalculatorProps) {
  const [blueRate, setBlueRate] = useState<number>(initialBlueRate)
  const [blueRateData, setBlueRateData] = useState<BlueRateData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [customRate, setCustomRate] = useState<string>(initialBlueRate.toString())
  const [scenarioRate, setScenarioRate] = useState<number>(initialBlueRate)
  
  // Tax configuration (Argentina)
  const taxConfig = {
    iva: 0.21,          // 21% IVA
    internalTax: 0.20,  // 20% impuesto interno
    grossIncome: 0.03,  // 3% ingresos brutos
    municipal: 0.02,    // 2% tasa municipal
  }
  
  const totalTaxRate = taxConfig.iva + taxConfig.internalTax + taxConfig.grossIncome + taxConfig.municipal
  
  // Calculate prices
  const calculatePriceUSD = (priceARS: number, rate: number) => priceARS / rate
  const calculatePriceWithTaxes = (priceARS: number) => priceARS * (1 + totalTaxRate)
  
  const priceUSD = calculatePriceUSD(basePriceARS, blueRate)
  const priceWithTaxes = calculatePriceWithTaxes(basePriceARS)
  const priceWithTaxesUSD = calculatePriceUSD(priceWithTaxes, blueRate)
  
  // Tax breakdown
  const taxBreakdown = {
    iva: basePriceARS * taxConfig.iva,
    internalTax: basePriceARS * taxConfig.internalTax,
    grossIncome: basePriceARS * taxConfig.grossIncome,
    municipal: basePriceARS * taxConfig.municipal,
  }
  
  // Fetch current blue rate
  const loadBlueRate = async () => {
    setIsLoading(true)
    try {
      const data = await fetchBlueRate()
      setBlueRateData(data)
      setBlueRate(data.average)
      setCustomRate(data.average.toString())
      setScenarioRate(data.average)
    } catch (error) {
      console.error('Error fetching blue rate:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  // Load blue rate on mount
  useEffect(() => {
    loadBlueRate()
  }, [])
  
  // Handle custom rate input
  const handleCustomRateChange = (value: string) => {
    setCustomRate(value)
    const numValue = parseFloat(value)
    if (!isNaN(numValue) && numValue > 0) {
      setBlueRate(numValue)
    }
  }
  
  // Apply custom rate
  const applyCustomRate = () => {
    const numValue = parseFloat(customRate)
    if (!isNaN(numValue) && numValue > 0) {
      setBlueRate(numValue)
    }
  }
  
  // Scenario calculations
  const scenarios = [
    { label: 'Optimista', rate: blueRate * 0.9, color: 'text-green-600', icon: TrendingDown },
    { label: 'Actual', rate: blueRate, color: 'text-blue-600', icon: DollarSign },
    { label: 'Pesimista', rate: blueRate * 1.1, color: 'text-red-600', icon: TrendingUp },
  ]
  
  // Monthly payment calculations
  const calculateMonthlyPayment = (totalPrice: number, months: number, interestRate: number = 0.15) => {
    const monthlyInterest = interestRate / 12
    const payment = totalPrice * (monthlyInterest * Math.pow(1 + monthlyInterest, months)) / 
                    (Math.pow(1 + monthlyInterest, months) - 1)
    return payment
  }
  
  const financingTerms = [12, 24, 36, 48, 60]
  
  return (
    <div className="space-y-6">
      {/* Blue Rate Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center">
            <DollarSign className="h-5 w-5 mr-2 text-green-600" />
            Cotización Dólar Blue
          </h3>
          <button
            onClick={loadBlueRate}
            disabled={isLoading}
            className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Actualizando...' : 'Actualizar'}</span>
          </button>
        </div>
        
        {blueRateData && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-sm text-gray-600">Compra</div>
                <div className="text-xl font-bold text-gray-900">
                  ${blueRateData.buy.toLocaleString('es-AR')}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Venta</div>
                <div className="text-xl font-bold text-gray-900">
                  ${blueRateData.sell.toLocaleString('es-AR')}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Promedio</div>
                <div className="text-xl font-bold text-argentina-blue">
                  ${blueRateData.average.toLocaleString('es-AR')}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Actualizado</div>
                <div className="text-lg font-medium text-gray-900">
                  {blueRateData.lastUpdated}
                </div>
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Fuente: {blueRateData.source} • {blueRateData.date}
            </div>
          </div>
        )}
        
        {/* Custom Rate Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ingresar cotización personalizada
          </label>
          <div className="flex space-x-2">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">$</span>
              </div>
              <input
                type="number"
                value={customRate}
                onChange={(e) => handleCustomRateChange(e.target.value)}
                className="pl-8 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-argentina-blue focus:border-transparent"
                placeholder="Ej: 1250"
                min="1"
                step="1"
              />
            </div>
            <button
              onClick={applyCustomRate}
              className="px-4 py-2 bg-argentina-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Aplicar
            </button>
          </div>
          <div className="mt-2 text-sm text-gray-500">
            La cotización afecta todos los cálculos en dólares
          </div>
        </div>
        
        {/* Historical Rates */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">
            Evolución histórica del dólar blue
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 font-medium text-gray-700">Mes</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-700">Cotización</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-700">Precio base (USD)</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-700">Variación</th>
                </tr>
              </thead>
              <tbody>
                {historicalBlueRates.map((item, index) => {
                  const historicalPriceUSD = calculatePriceUSD(basePriceARS, item.rate)
                  const variation = index > 0 
                    ? ((item.rate - historicalBlueRates[index - 1].rate) / historicalBlueRates[index - 1].rate * 100).toFixed(1)
                    : '0.0'
                  
                  return (
                    <tr key={item.month} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 px-3">
                        <div className="font-medium">{item.month}</div>
                      </td>
                      <td className="py-2 px-3">
                        <div className="font-bold">${item.rate.toLocaleString('es-AR')}</div>
                      </td>
                      <td className="py-2 px-3">
                        <div>USD {historicalPriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}</div>
                      </td>
                      <td className="py-2 px-3">
                        <div className={`flex items-center ${parseFloat(variation) >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {parseFloat(variation) >= 0 ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                          {Math.abs(parseFloat(variation))}%
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Price Scenarios */}
      {showScenarios && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Calculator className="h-5 w-5 mr-2 text-argentina-blue" />
            Escenarios de precio según dólar blue
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {scenarios.map((scenario, index) => {
              const ScenarioIcon = scenario.icon
              const scenarioPriceUSD = calculatePriceUSD(basePriceARS, scenario.rate)
              const scenarioPriceWithTaxesUSD = calculatePriceUSD(calculatePriceWithTaxes(basePriceARS), scenario.rate)
              
              return (
                <div 
                  key={scenario.label} 
                  className={`p-4 rounded-lg border-2 ${
                    index === 1 
                      ? 'border-argentina-blue bg-blue-50' 
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <ScenarioIcon className={`h-5 w-5 ${scenario.color}`} />
                      <span className={`font-bold ${scenario.color}`}>
                        {scenario.label}
                      </span>
                    </div>
                    <div className="text-sm font-medium">
                      ${scenario.rate.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="text-sm text-gray-600">Precio base</div>
                      <div className="text-lg font-bold">
                        USD {scenarioPriceUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Con impuestos</div>
                      <div className="text-lg font-bold">
                        USD {scenarioPriceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                      </div>
                    </div>
                  </div>
                  
                  {index !== 1 && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="text-sm">
                        <span className="text-gray-600">Diferencia vs actual:</span>
                        <span className={`ml-2 font-medium ${index === 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {index === 0 ? '-' : '+'}
                          {Math.abs(((scenario.rate - blueRate) / blueRate * 100)).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p>
              💡 <strong>Nota:</strong> Los escenarios muestran cómo cambiaría el precio en USD 
              si el dólar blue variara ±10%. El precio en pesos argentinos se mantiene constante.
            </p>
          </div>
        </div>
      )}
      
      {/* Monthly Payments */}
      {showMonthlyPayments && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Cuotas mensuales estimadas
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Plazo</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Cuota mensual (ARS)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Cuota mensual (USD)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Interés total</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Total a pagar</th>
                </tr>
              </thead>
              <tbody>
                {financingTerms.map(months => {
                  const monthlyPaymentARS = calculateMonthlyPayment(priceWithTaxes, months)
                  const monthlyPaymentUSD = calculatePriceUSD(monthlyPaymentARS, blueRate)
                  const totalPayment = monthlyPaymentARS * months
                  const totalInterest = totalPayment - priceWithTaxes
                  
                  return (
                    <tr key={months} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-bold">{months} meses</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">
                          ${monthlyPaymentARS.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-gray-700">
                          USD {monthlyPaymentUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-red-600">
                          ${totalInterest.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                        <div className="text-xs text-gray-500">
                          ({(totalInterest / priceWithTaxes * 100).toFixed(1)}%)
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">
                          ${totalPayment.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                        <div className="text-xs text-gray-500">
                          USD {calculatePriceUSD(totalPayment, blueRate).toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
            <div className="text-sm text-yellow-800">
              <p className="font-medium mb-1">⚠️ Consideraciones importantes:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Cálculos con tasa de interés estimada del 15% anual (1.25% mensual)</li>
                <li>No incluye seguros, patentamiento, ni gastos administrativos</li>
                <li>Las tasas reales varían según entidad financiera y perfil crediticio</li>
                <li>Consultar con concesionarios oficiales para planes vigentes</li>
              </ul>
            </div>
          </div>
        </div>
      )}
      
      {/* Tax Breakdown */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Desglose de impuestos
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Precio base</div>
              <div className="text-2xl font-bold text-gray-900">
                ${basePriceARS.toLocaleString('es-AR')}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Total impuestos</div>
              <div className="text-2xl font-bold text-red-600">
                ${(priceWithTaxes - basePriceARS).toLocaleString('es-AR')}
              </div>
              <div className="text-sm text-gray-600">
                ({(totalTaxRate * 100).toFixed(0)}% del precio base)
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-3">Detalle de impuestos:</div>
            <div className="space-y-2">
              {Object.entries(taxBreakdown).map(([key, amount]) => {
                const labels: Record<string, string> = {
                  iva: 'IVA (21%)',
                  internalTax: 'Impuesto Interno (20%)',
                  grossIncome: 'Ingresos Brutos (3%)',
                  municipal: 'Tasa Municipal (2%)'
                }
                
                const percentages: Record<string, string> = {
                  iva: '21%',
                  internalTax: '20%',
                  grossIncome: '3%',
                  municipal: '2%'
                }
                
                return (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-gray-700">{labels[key]}</span>
                    <div className="text-right">
                      <div className="font-medium">${amount.toLocaleString('es-AR')}</div>
                      <div className="text-xs text-gray-500">{percentages[key]}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-gray-600">Precio final</div>
                <div className="text-3xl font-bold text-gray-900">
                  ${priceWithTaxes.toLocaleString('es-AR')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">En dólares blue</div>
                <div className="text-2xl font-bold text-argentina-blue">
                  USD {priceWithTaxesUSD.toLocaleString('es-AR', { minimumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}