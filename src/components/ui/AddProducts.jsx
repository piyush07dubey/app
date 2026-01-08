"use client"
import React, { useState } from 'react'
import { Input } from './input'
import { Button } from './button'
const AddProducts = ({user}) => {
  const [url,setUrl]=useState('')
  const[loading,setLoading]=useState(false)
  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const response=await fetch('/api/add-product',{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify({url,user})
      })
      if(!response.ok){
        throw new Error('Failed to add product')
      }
      const data=await response.json()
      console.log(data)
    }catch(error){
      console.error(error)
    }finally{
      setLoading(false)
      setUrl('')
    }
  }
  return (
    <>
    <form onSubmit={handleSubmit} className='w-full max-w-2xl mx-auto'>
    <div className='flex flex-col sm:flex-row gap-2'>
<Input type="url" value={url} onChange={(e)=>setUrl(e.target.value)}
placeholder="Enter the product URL" className="h-12 text-base"
required disabled={loading}/>
<Button className="bg-orange-500 hover:bg-orange-600 h-10 sm:h-12 px-8 "
type="submit"
disabled={loading}
size='lg'>
  {loading ? (
    <>
    <Loader2 className="mr-2 h-4 w-4 animate-spin " />
    Adding...</>
  ):(
    "Track Price"
  )}
</Button>
    </div>
    </form>
    </>
  )
}

export default AddProducts