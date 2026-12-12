import Product from "../models/Product.js"
import { Request, Response } from "express";

// GET / api / products/flash-deals
export const getFlashDeals = async(req:Request , res:Response) =>
{
    const products = await Product.find(
        { stock: {$gt : 0}},
        null,
         
        {orderBy : {originalPrice: "desc"}}
    );
    const productsWithDiscount = products.map((p:any)=>
    {
        const discount = p.originalPrice && p.price ? Math.round(((p.originalPrice - p.price) / p.origialPrice ) * 100): 0;
        return {...p, discount}
    })

    res.json({products:productsWithDiscount.slice(0,8)})
}

// GET / api  products

export const getProducts = async(req:Request , res:Response) =>
{
    const {category , search, minPrice , maxPrice , sort} = req.query;

     const where : any = {};
     if(category && category !=="all") where.category = category as string;

     if(search) where.name = {contains : search as string, mode : "insensitive"};
     if(minPrice || maxPrice)
     {
        where.price = {};
        if(minPrice) where.price.gte = Number(minPrice)
        if(maxPrice) where.price.lte = Number(maxPrice)

     }

     const orderBy : any={};
     if(sort === "price-low") orderBy.price = "asc"
     else if(sort === "price-high") orderBy.price = "desc"
     else orderBy.createdAt = "desc"

     const products = await Product.find(orderBy)

     const productsWithDiscount = products.map((p:any)=>
    {
        const discount = p.originalPrice && p.price ? Math.round(((p.originalPrice - p.price) / p.origialPrice ) * 100): 0;
        return {...p, discount}
    })

    res.json({products:productsWithDiscount})
     



}
