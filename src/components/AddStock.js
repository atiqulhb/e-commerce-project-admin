import { useState } from 'react'
import styled from 'styled-components'
import { gql, useMutation } from '@apollo/client'

const ADD_STOCK = gql`
	mutation ADD_STOCK($name: String, $price: Float, $image: String, $quantity: Float){
	  createStock(data: {
	    item: { create: {
	      name: $name
	      price: $price
	      image: $image
	    }}
	    quantity: $quantity
	    date: $date
	  }){
	    id
	    date
	    item {
	      name
	      price
	    }
	    quantity
	  }
	}
`

const AddStockLayout = styled.div`
	width: 100%;
	height: 100vh;
	display: flex;
	justify-content: center;
	align-items: center;
`

const StyledForm = styled.form`
	width: 300px;
	height: auto;
	display: flex;
	flex-direction: column;
`



export default function AddStock() {
	const [variables, setVariables] = useState({
		name: '',
		price: null,
		image: '',
		quantity: null,
	})
	const [addStock] = useMutation(ADD_STOCK, { variables: { ...variables, date: new Date() } })
		function handleChange(e) {
		let { value, name, type } = e.target;
		if (type === 'number') {
			value = parseFloat(value);
		}
		if (type === 'file') {
			if(window !== 'undefined') {
				// console.log(typeof e.target.files[0].name)
				value = '/' + e.target.files[0].name
			}
		}
		setVariables({
			...variables,
			[name]: value,
		});
	}
	return (
		<AddStockLayout>
			<StyledForm
				onSubmit={async e => {
			        e.preventDefault();
			        const res = await addStock();
			        console.log(res);
			        setVariables({name: '', price: null, image: '', quantity: null})
				}}
			>
				<input type="text" name="name"  placeholder="Name" onChange={handleChange}/>
				<input type="number" step="0.01" min={0} name="price" placeholder="Price" onChange={handleChange}/>
				<input type="text" name="image"  placeholder="Image" onChange={handleChange}/>
				<input type="number" step="0.01" min={0} name="quantity"  placeholder="Quantity" onChange={handleChange}/>
				<button type="submit">Add Product</button>
			</StyledForm>
		</AddStockLayout>
	)
}