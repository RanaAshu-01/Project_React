import { useState } from 'react'
import './App.css'
import './index.css'
import Section1 from './componets/Section1/Section1'


const App = () => {

const users = [
  {
    img: 'https://plus.unsplash.com/premium_photo-1688822011902-55a31e5a17a1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Satisfied',
    color: 'royalblue'
  },
  {
    img: 'https://images.unsplash.com/photo-1769251301947-17be803ef470?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underserved',
    color: 'orange'
  },
  {
    img: 'https://images.unsplash.com/photo-1769628027250-d2a7a5a4eb64?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underbnaked',
    color: 'red'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1676651178922-668b5fa0cee9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underbnaked',
    color: 'red'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1676581945266-c719e126befa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underbnaked',
    color: 'red'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1664199486422-56a6623eae53?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underbnaked',
    color: 'red'
  },
  {
    img: 'https://plus.unsplash.com/premium_vector-1682301781427-00b323acb820?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' ,
    intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et rerum vel voluptates.',
    tag: 'Underbnaked',
    color: 'red'
  },
]

  return (
    <div>
      <Section1 users={users}/>
      
    </div>
  )
} 




export default App
