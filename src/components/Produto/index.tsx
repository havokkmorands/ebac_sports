import { Produto } from '../../models/Produto'
import * as S from './styles'

import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../store'

import { adicionar } from '../../store/reducers/carrinho'
import {
  adicionarFavorito,
  removerFavorito
} from '../../store/reducers/favoritos'

type Props = {
  produto: Produto
}

export const paraReal = (valor: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor)

const ProdutoComponent = ({ produto }: Props) => {
  const dispatch = useDispatch()

  const favoritos = useSelector(
    (state: RootState) => state.favoritos.itens
  )

  const itensNoCarrinho = useSelector(
    (state: RootState) => state.carrinho.itens
  )

  const estaNosFavoritos = favoritos.some(
    (item: Produto) => item.id === produto.id
  )

  const adicionarAoCarrinho = () => {
    const produtoJaExiste = itensNoCarrinho.some(
      (item) => item.id === produto.id
    )

    if (produtoJaExiste) {
      alert('Item já adicionado')
      return
    }

    dispatch(adicionar(produto))
  }

  const favoritar = () => {
    if (estaNosFavoritos) {
      dispatch(removerFavorito(produto.id))
    } else {
      dispatch(adicionarFavorito(produto))
    }
  }

  return (
    <S.Produto>
      <S.Capa>
        <img src={produto.imagem} alt={produto.nome} />
      </S.Capa>

      <S.Titulo>{produto.nome}</S.Titulo>

      <S.Prices>
        <strong>{paraReal(produto.preco)}</strong>
      </S.Prices>

      <S.BtnComprar onClick={favoritar} type="button">
        {estaNosFavoritos
          ? '- Remover dos favoritos'
          : '+ Adicionar aos favoritos'}
      </S.BtnComprar>

      <S.BtnComprar onClick={adicionarAoCarrinho} type="button">
        Adicionar ao carrinho
      </S.BtnComprar>
    </S.Produto>
  )
}

export default ProdutoComponent
