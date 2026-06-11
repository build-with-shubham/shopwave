import { useState } from 'react'

export function useAddToCart(dispatch) {
  const [adding, setAdding] = useState(false)
  const [addError, setAddError] = useState(null)
  const [addSuccess, setAddSuccess] = useState(false)

  async function addToCart(product, variant, quantity) {
    setAdding(true)
    setAddError(null)
    setAddSuccess(false)

    await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400))

    if (Math.random() < 0.2) {
      setAddError('Could not add to cart — please try again.')
      setAdding(false)
      return
    }

    dispatch({ type: 'ADD_ITEM', payload: { product, variant, quantity } })
    setAddSuccess(true)
    setAdding(false)

    // reset success after 2s
    setTimeout(() => setAddSuccess(false), 2000)
  }

  return { addToCart, adding, addError, addSuccess }
}
