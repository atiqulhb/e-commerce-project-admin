import { useState, useEffect } from 'react'
import { gql, useMutation } from '@apollo/client'
import { useHistory } from "react-router-dom"
import { useAuth } from './AuthState'

const SEND_EMAIL_FOR_2F_AUTHENTICATION = gql`
	mutation SEND_EMAIL_FOR_2F_AUTHENTICATION ($email: String!){
		sendEmailForTwoFactorAuth (email: $email) {
			successMessage
		}
	}
`

export default function Login() {
	const { isAthenticated, login } = useAuth()
	let history = useHistory()

	useEffect(() => {
		if(isAthenticated) {
			history.push('/')
		}
	},[])

	useEffect(() => {
		if(isAthenticated) {
			history.push('/')
		}
	},[isAthenticated])

	const [variables, setVariables] = useState({
		email: '',
		password: ''
	})
	const [emailFor2F] = useMutation(SEND_EMAIL_FOR_2F_AUTHENTICATION)
	return (
		<form onSubmit={async e => {
			e.preventDefault()
			const res = await login({ variables })
			console.log(res)
// 			if(!!res.data) {
// 				console.log(res.data.authenticateUserWithPassword.item.email )
// 
// 				emailFor2F({ variables: { email: res.data.authenticateUserWithPassword.item.email }})
// 			}
			// history.push("/home")
		}}>
			<input type="email" onChange={e => setVariables({...variables, email: e.target.value })}/>
			<input type="password" onChange={e => setVariables({...variables, password: e.target.value })}/>
			<button type="submit">Login</button>
		</form>
	)
}

