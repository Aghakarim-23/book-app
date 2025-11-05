import { Book } from "../models/Book.js";

export const books = async (req,res) => {
    try {
        const books = await Book.find()
        if(!books) {
            return res.status(404).json({message: "Books are not found"})
        }
        res.status(200).json({
            count: books.length,
            books
        })
    } catch (error) {
        console.error(error)
    }
}

export const createBook = async (req, res) => {
    try {
        const {title, author, publishYear} = req.body;

        const newBook = await Book.create({
            title,
            author,
            publishYear
        })

        res.status(201).json({message: "Book created successfully", book: newBook})

    } catch (error) {
         console.error(error);
         res.status(500).json({ message: "Error creating book", error });
    }
}


export const getBook = async (req, res) => {
    try {
        const {id} = req.params;
        const book = await Book.findById(id)

        if(!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json(book)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error fetching book", error });
    }
}


export const updateBook = async (req, res) => {
    try {
        const {id} = req.params;
        const updatedBookInformation = req.body;

        const updatedBook = await Book.findByIdAndUpdate(
            id,
            updatedBookInformation,
            {new: true}

        );

          if (!updatedBook) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({ message: "Book updated successfully", book: updatedBook })
       
    } catch (error) {
        res.status(500).json({ message: "Error updating book", error });
    }
}


export const deleteBook = async (req, res) => {
    const {id} = req.params;
    try {
        const deletedBook = await Book.findByIdAndDelete(id)

        if(!deletedBook) {
            return res.status(404).json({message: "Book not found"})
        }

        res.status(200).json({message: "Book successfully deleted", book: deletedBook})
    } catch (error) {
        res.status(500).json({ message: "Error deleting book", error });

    }
}

