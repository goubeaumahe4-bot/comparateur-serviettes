import React, { useEffect, useState } from 'react'


export default function Reviews({ productId }){
const [reviews, setReviews] = useState([])
const [form, setForm] = useState({ author:'', rating:5, comment:'' })


useEffect(()=>{ fetchReviews() }, [productId])


async function fetchReviews(){
const res = await fetch(`/api/reviews?productId=${productId}`)
const data = await