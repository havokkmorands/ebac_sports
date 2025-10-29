import Produto from '../components/Produto'
import { ProdutoType } from '../App'
import { useGetProdutosQuery } from '../services/api'

import * as S from './styles'

import { useSelector } from 'react-redux'
import { RootReducer } from '../store'

const Produtos = () => {
  const { data: produtos, isLoading } = useGetProdutosQuery()
  const favoritos = useSelector(
    (state: RootReducer) => state.favorito.favoritos
  )

  if (isLoading) return <h2>Carregando...</h2>

  // Corrigido: espera um array favoritos como parâmetro
  const produtoEstaNosFavoritos = (
    produto: ProdutoType,
    favoritos: ProdutoType[]
  ): boolean => {
    const produtoId = produto.id
    const idsDosFavoritos = favoritos.map((f: ProdutoType) => f.id)
    return idsDosFavoritos.includes(produtoId)
  }

  return (
    <>
      <S.Produtos>
        {produtos?.map((produto) => (
          <Produto
            key={produto.id}
            produto={produto}
            estaNosFavoritos={produtoEstaNosFavoritos(produto, favoritos)}
          />
        ))}
      </S.Produtos>
    </>
  )
}

export default Produtos
