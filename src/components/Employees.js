import { useState } from 'react'
import styled from 'styled-components'
import { gql, useMutation, useQuery } from '@apollo/client'

const ADD_EMPLOYEE = gql`
	mutation ADD_EMPLOYEE ($name: String, $email: String!, $password: String, $role: UserRoleType!) {
		createUser(data: {
			name: $name
			email: $email
			password: $password
			role: $role
		}){
			id
			name
			email
			password_is_set
			role
		}
	}
`

const ALL_EMPLOYEES = gql`
	query ALL_EMPLOYEES ($role: UserRoleType!) {
		allUsers(where: {
			role: $role
		}){
			id
			name
			email
			role
		}
	}
`

const EmployeesStyle = styled.div`
	width: 100%;
	height: 100%;
	h2 {
		text-align: center;
	}
`

const Nav = styled.div`
	width: 100%;
	display: flex;
	justify-content: space-around;
	span {
		cursor: pointer;
		&.active {
			border-bottom: 1px solid black;
		}
	}
`

export default function Employees() {
	const [tab, setTab] = useState('all-employess')
	return (
		<div>
			<h2>Employees</h2>
			<Nav>
				<span className={ tab === 'all-employess' ? 'active' : null } onClick={() => setTab('all-employess')}>All Employees</span>
				<span className={ tab === 'add-employee' ? 'active' : null } onClick={() => setTab('add-employee')}>Add Employee</span>
				<span className={ tab === 'manage-permissions' ? 'active' : null } onClick={() => setTab('manage-permissions')}>Manage Permissions</span>
			</Nav>
			{{
				'all-employess': <AllEmployees/>,
				'add-employee': <AddEmployee/>,
				'manage-permissions': <ManagePermissions/>,
		    } [tab] }
		</div>
	)
}

function AllEmployees() {
	const { data } = useQuery(ALL_EMPLOYEES, { variables: { role: "EMPLOYEE" }})
	if (!data) return null
	return (
		<div>
			<ol>
				{data.allUsers.map(({ id, name, email }) => (
					<li key={id}>
						<ul>
							<li>{name}</li>
							<li>{email}</li>
						</ul>
					</li>
				))}
			</ol>
		</div>
	)
}

function AddEmployee() {
	const [variables, setVariables] = useState({
		name: undefined,
		email: undefined,
		password: undefined,
	})
	const [add] = useMutation(ADD_EMPLOYEE, { variables: { ...variables, role: "EMPLOYEE" }})
	function handleChange(e) {
		const { name, value } = e.target
		setVariables({ ...variables, [name]: value })
	}
	async function handleSubmit(e) {
		e.preventDefault()
		const res = await add()
		console.log(res)
		if (res.data) {
			document.getElementById('form').reset()
        	setVariables({ name: undefined, email: undefined, password: undefined })
		}
	}
	return (
		<form id="form" onSubmit={handleSubmit}>
			<input type="text" name="name" onChange={handleChange}/>
			<input type="email" name="email" onChange={handleChange}/>
			<input type="password" name="password" onChange={handleChange}/>
			<button type="submit">Add Employee</button>
		</form>
	)
}

function ManagePermissions() {
	return (
		<div/>
	)
}
