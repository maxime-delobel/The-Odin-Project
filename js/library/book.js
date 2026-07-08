let myLibrary = [];
class Book {
    constructor (title, author, pages, isRead, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
    this.id = id;
    }
    info() {
        return `${this.title} by ${this.author}, ${this.pages}, ${this.isread ? "is read": "not read yet"}`

    };
}

function addBookToLibrary(title, author, pages, isRead){
    myLibrary.push(new Book(title,author,pages,isRead, crypto.randomUUID()))
    sessionStorage.setItem("myLibrary" ,JSON.stringify(myLibrary))
    
    
}

function showBooks() {
    const divElement = document.getElementById("library-container");
    divElement.innerHTML = ""
    myLibrary = JSON.parse(sessionStorage.getItem("myLibrary"))
   
    myLibrary.forEach(book => {
        const boekDiv = document.createElement("div")
        const imgCover = document.createElement("img")
        const textElement = document.createElement("p")
        const pages = document.createElement("p")
        const removeButton = document.createElement("button")

        removeButton.value = book.title
        removeButton.textContent = "Remove"
        
        const imageName = book.title.split(" ").join("_")
        imgCover.setAttribute("src", `./images/${imageName}.jpg`)
        textElement.innerText = `${book.title} by ${book.author}`
        pages.innerText = `${book.pages} pgs`

        divElement.appendChild(boekDiv)
        boekDiv.appendChild(imgCover)
        boekDiv.appendChild(textElement)
        boekDiv.appendChild(pages)
        boekDiv.appendChild(removeButton)

        if (book.isRead){
            boekDiv.style.borderColor = "green"
            
        }
        else {
            boekDiv.style.borderColor = "red"
        }
        boekDiv.style.borderWidth = "5px"

        boekDiv.onclick = () => {
            if (book.isRead){ book.isRead = false; boekDiv.style.borderColor = "red"}
            else {book.isRead = true; boekDiv.style.borderColor = "green"}
    }
        removeButton.onclick = () => {
            myLibrary.splice(myLibrary.findIndex(book => book.title === removeButton.value), 1)
            sessionStorage.setItem("myLibrary", JSON.stringify(myLibrary))
            this.showBooks()

        }
    });
}


showBooks();
const addButton = document.getElementById("new-book-btn")
const newBookDialog = document.getElementById("new-book-dialog")
addButton.onclick = () => {
    newBookDialog.showModal();
}

const cancelButton = document.getElementById("cancel-btn")
cancelButton.onclick = () => {
    newBookDialog.close();
}

const submitButton = document.getElementById("submit-btn")
submitButton.onclick = () => {
    const title = document.getElementById("title").value
    const author = document.getElementById("author").value
    const pages = document.getElementById("pages").value
    const isRead = document.getElementById("read").checked
    newBookDialog.close();

    if (myLibrary.some(book => book.title === title)) {
        alert("Book already in library, not adding")
    }
    else {
    this.addBookToLibrary(title,author,pages,isRead)
    this.showBooks()
    }
    
}


