const addBookSection = document.querySelector('.add-book-section');
const toggleFormBtn = document.querySelector('#toggle-form');
const typeSelect = document.getElementById('type');
const ebookDetails = document.getElementById('ebook-details');
const bookForm = document.getElementById('book-form');
const bookList = document.getElementById("book-list");
const books = [];
toggleFormBtn.addEventListener('click', () => {
    if (addBookSection.style.display === 'none') {
        addBookSection.style.display = 'block';
        toggleFormBtn.textContent = 'Hide Form';
    } else {
        addBookSection.style.display = 'none';
        toggleFormBtn.textContent = 'Add New Book';
    }
});
//e-books 
typeSelect.addEventListener('change', () => {
    //console.log(typeSelect.value);
    if (typeSelect.value === 'E-Book') {
        ebookDetails.style.display = 'block';
    } else {
        ebookDetails.style.display = 'none';
    }
});
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const book = new Book(title, author);
    books.push(book);
    saveBooks();
    displayBooks();
    bookForm.reset();
})
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.type = "physical";
        this.id = Date.now();
        this.available = true;
        this.borrower = null;
    }
    borrow(borrowerName) {
        this.available = false;
        this.borrower = borrowerName;
    }
    makeReturn() {
        this.borrower = null;
        this.available = true;
    }

    //getHTMl refers to retriving the Html content of elements identified by a specific css class.
    getHTML(){
        return `<div class="book-card"  data-id="${this.id}">
                        <h3 class="book-title">${this.title}</h3>
                        <div class="book-meta">Author: ${this.author}</div>
                        <div class="book-meta">Status: ${this.borrower ? `Borrowed by ${this.borrower}` : 'Available'}</div>
                        <div class="book-actions">${this.available ? `<button class="btn btn-borrow">Borrow</button>` : `<button class='btn btn-return'>Return</button>`}
                            <button class="btn btn-remove">Remove</button>
                        </div>
                        </div>`;        
              }
    }
function displayBooks() {
    bookList.innerHTML = '';
    if (books.length === 0) {
        bookList.innerHTML = '<p>No Books Found</p>';
    }else{
    books.forEach(b => {
        bookList.innerHTML += b.getHTML();
    })
    //borrow button functional
    document.querySelectorAll('.btn-borrow').forEach((button) => {
        button.addEventListener('click', (e) => {
            const bookId = e.target.closest('.book-card').getAttribute("data-id");
            const bookBorrower = prompt('Enter your name');
            if(bookBorrower !== null && bookBorrower.trim()!==''){
            borrowBooks(bookId,bookBorrower);
            }
        });
    })
}
document.querySelectorAll('.btn-return').forEach((button) => {
    button.addEventListener("click",(e) => {
        const bookId = e.target.closest('.book-card').getAttribute("data-id");
        returnBooks(bookId);
    })
})
document.querySelectorAll('.btn-remove').forEach((button) =>{
    button.addEventListener('click',(e)=>{
        const bookCard = e.target.closest('.book-card');
        const bookId = bookCard.getAttribute('data-id');
        const removingBook = books.findIndex(b => b.id == bookId);
        const isConfirm = confirm('Are you sure you want to remove this book?')
        if(isConfirm && removingBook !== -1){
            books.splice(removingBook,1);
            saveBooks();
            bookCard.remove();
            displayBooks();
        }
       
    }) 
})
}
function borrowBooks(bookId, bookBorrower) {
    books.forEach(b => {
        if (b.id == bookId) {
            b.borrow(bookBorrower)
        }           
})
saveBooks();
displayBooks();
}
function returnBooks(bookId){
    books.forEach(b =>{
        if(b.id == bookId){
            b.makeReturn();
        }
    })
    saveBooks();
displayBooks();
}
//local storage
function saveBooks() {
    localStorage.setItem('books', JSON.stringify(books))
}
function loadBook() {
    const stored = localStorage.getItem('books');
    if (stored) {
        const parseBooks = JSON.parse(stored);//strings back to objects (original form)
        books.length = 0;
        parseBooks.forEach(b => {
            const newBook = new Book(b.title,b.author);
            newBook.id = b.id;
            newBook.available = b.available;
            newBook.borrower = b.borrower;
            books.push(newBook);
        })
         displayBooks();
    }
   
}


document.addEventListener('DOMContentLoaded', () => {
    loadBook();
});