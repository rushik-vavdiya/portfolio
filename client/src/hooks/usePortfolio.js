import { useContext } from 'react'
import { PortfolioContext } from '../context/portfolio-context.js'

export const usePortfolio = () => useContext(PortfolioContext)
