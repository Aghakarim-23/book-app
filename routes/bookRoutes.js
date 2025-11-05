import express from "express"
import { books, createBook, getBook, updateBook, deleteBook } from "../controllers/bookControllers.js"

const router = express.Router()

router.get("/", books)
router.post("/createBook", createBook)
router.get("/:id", getBook)
router.put("/:id", updateBook)
router.delete("/:id", deleteBook)

export default router
