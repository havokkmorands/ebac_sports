import { useSelector } from 'react-redux'
import { RootState } from './store'

const Header = () => {
  const itensNoCarrinho = useSelector(
    (state: RootState) => state.carrinho.itens
  )

  return (
    <header>
      <h1>EBAC Sports</h1>
      <span>{itensNoCarrinho.length}</span>
    </header>
  )
}

export default Header
