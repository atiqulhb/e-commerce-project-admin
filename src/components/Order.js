import React from 'react'
import useQueryParam from '../hooks/useQueryParam'
import { gql, useQuery } from '@apollo/client'
import styled from 'styled-components'

const OrderStyle = styled.div`
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	h1 {
		text-align: center;
	}
	& > div {
		&:nth-child(1) {
			width: 100%;
			height: 150px;
			display: flex;
			& > div {
				&:nth-child(1) {
					flex: 1;
					display: flex;
					flex-direction: column;
					align-items: flex-start;
					h3 {
						margin: 0;
						padding: 0;
					}
				}
				&:nth-child(2) {
					flex: 1;
					display: flex;
					flex-direction: column;
					align-items: flex-end;
				}
			}
		}
		&:nth-child(2) {
			flex: 1;
		}
	}
`


const ORDER_INFO = gql`
	query QUERY_INFO ($id: ID!) {
		Order(where: {
			id: $id
		}){
			orderer {
				id
				name
				email
			}
			totalAmounts
		}
	}
`

export default function Order() {
	let queryParam = useQueryParam()
	const id = queryParam.get('id')

	const { data, loading, error } = useQuery(ORDER_INFO, { variables: { id }})

	if (loading) return <p>loading...</p>
	if (error) return <p>error occured</p>

	const { orderer, totalAmounts } = data.Order

	return (
		<OrderStyle>
			<h1>Order</h1>
			<div>
				<div>
					<h3>{orderer.name}</h3>
					<span>{orderer.email}</span>
				</div>
				<div>
					<span>Florowista</span>
					<span>{totalAmounts}</span>
				</div>
			</div>
			<div></div>
		</OrderStyle>
	)
}