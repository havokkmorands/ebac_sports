import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { ProdutoType } from '../App'

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/ebac_sports'
  }),
  endpoints: (builder) => ({
    getProdutos: builder.query<ProdutoType[], void>({
      query: () => ''
    })
  })
})

export const { useGetProdutosQuery } = api

export default api
