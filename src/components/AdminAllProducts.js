import React from 'react'
import styled from 'styled-components'
import { gql, useQuery, useMutation } from '@apollo/client'

const All_PRODUCT_QUERY = gql`
	{
		allProducts {
			id
			name
			price
		}
	}
`

const DELETE_PRODUCT = gql`
	mutation DELETE_PRODUCT($id: ID!){
	  deleteProduct(id: $id) {
	    id
	  }
	}
	`

const ProductsTable = styled.div`
	display: flex;
	width: 100%;
	flex-direction: column;
`
const ProductsTableHead = styled.div`
	width: 100%;
	display: flex;
	/*justify-content: space-around;*/
	span {
		flex: 1;
		display: flex;
		justify-content: center;
	}
`

const ProductsList = styled.div`
	width: 100%;
	display: flex;
	/*justify-content: space-around;*/
	border-bottom: 1px solid black;
	span {
		flex: 1;
		display: flex;
		justify-content: center;
	}
`

export default function AdminAllProducts() {
	const { data } = useQuery(All_PRODUCT_QUERY)
	console.log(data)
	const [ deleteProduct ] = useMutation(DELETE_PRODUCT)
	if (!data) return null
	return (
		<ProductsTable>
			<ProductsTableHead>
				<span>Number</span>
				<span>Id</span>
				<span>Name</span>
				<span>Price</span>
				<span>Delete</span>
			</ProductsTableHead>
			{data.allProducts.map((product,key) => (
				<ProductsList key={key}>
					<span>{key}</span>
					<span>{product.id}</span>
					<span>{product.name}</span>
					<span>{product.price}</span>
					<span
						onClick={() => {
							deleteProduct({ variables: { id: product.id }})
							.catch(err => {
					            alert(err.message)
					        })
					    }}
        			>X</span>
				</ProductsList>
			))}
		</ProductsTable>

	)
}