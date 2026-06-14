const express = require("express");
const router = express.Router();
const Book = require("../models/book");


// GET ALL BOOKS
router.get("/", async (req,res)=>{
    try{

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page-1)*limit;

        let filter = {};

        if(req.query.author){
            filter.author = req.query.author;
        }

        if(req.query.genre){
            filter.genre = req.query.genre;
        }

        const books = await Book.find(filter)
            .skip(skip)
            .limit(limit);

        res.status(200).json(books);

    }catch(error){
        res.status(500).json({message:error.message});
    }
});


// GET SINGLE BOOK
router.get("/:id", async(req,res)=>{
    try{
        const book = await Book.findById(req.params.id);

        if(!book){
            return res.status(404).json({
                message:"Book not found"
            });
        }

        res.status(200).json(book);

    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});


// CREATE BOOK
router.post("/", async(req,res)=>{
    try{

        const {title,author,price} = req.body;

        if(!title || !author || !price){
            return res.status(400).json({
                message:"Title, Author and Price are required"
            });
        }

        const book = new Book(req.body);

        const newBook = await book.save();

        res.status(201).json(newBook);

    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});


// UPDATE BOOK
router.put("/:id", async(req,res)=>{
    try{

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        if(!book){
            return res.status(404).json({
                message:"Book not found"
            });
        }

        res.status(200).json(book);

    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});


// DELETE BOOK
router.delete("/:id", async(req,res)=>{
    try{

        const book = await Book.findByIdAndDelete(
            req.params.id
        );

        if(!book){
            return res.status(404).json({
                message:"Book not found"
            });
        }

        res.status(200).json({
            message:"Book deleted successfully"
        });

    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});

module.exports = router;