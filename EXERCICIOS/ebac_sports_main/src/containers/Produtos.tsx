import Produto from '../components/Produto'
import * as S from './styles'

import { useGetProdutosQuery } from '../services/api'
import { useDispatch, useSelector } from 'react-redux'
import { adicionarAoCarrinho } from '../slices/carrinhoSlice'
import { RootState, AppDispatch } from '../store'
import { Produto as ProdutoType } from '../types/Produto'

const ProdutosComponent = () => {
  const dispatch = useDispatch<AppDispatch>()

  const { data: produtos, isLoading } = useGetProdutosQuery()

  const favoritos = useSelector(
    (state: RootState) => state.carrinho.itens
  )

  const produtoEstaNosFavoritos = (produto: ProdutoType) => {
    return favoritos.some((f) => f.id === produto.id)
  }

  if (isLoading) {
    return <p>Carregando...</p>
  }

  return (
    <S.Produtos>
      {produtos?.map((produto) => (
        <Produto
          key={produto.id}
          produto={produto}
          estaNosFavoritos={produtoEstaNosFavoritos(produto)}
          favoritar={() => dispatch(adicionarAoCarrinho(produto))}
          aoComprar={() => dispatch(adicionarAoCarrinho(produto))}
        />
      ))}
    </S.Produtos>
  )
}

export default ProdutosComponent
