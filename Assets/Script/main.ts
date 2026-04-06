const AddForm = document.querySelector(".AddForm") as HTMLElement
const SearchForm = document.querySelector(".SearchForm") as HTMLElement
const container = document.querySelector(".container") as HTMLElement
const CategorySelect = document.querySelector(".categoryselect") as HTMLSelectElement
class Book {
    #title: string
    #author: string
    #category: string
    #isAvailable = true
    constructor(title: string, author: string, category: string, isAvailable: boolean) {
        this.#title = title
        this.#author = author
        this.#category = category
        this.#isAvailable = isAvailable
    }
    getTitle(): string {
        return this.#title
    }
    getAuthor(): string { return this.#author }
    getCategory(): string { return this.#category }
    setAvailability(value: boolean): void { this.#isAvailable = value }
    getAvailability(): boolean { return this.#isAvailable }
    displayInfo(): string {
        return (
            `
                <h1>${this.getTitle()}</h1>
                <p>${this.getAuthor()}</p>
                <p>${this.getCategory()}</p>
                <p>${this.getAvailability() ? "this book is available" : "this book is not available"}</p>`
        )
    }

}
const Book1 = new Book("name", "Author", "Category", true)
class ReferenceBook extends Book {
    #locationCode
    constructor(title: string, author: string, category: string, isAvailable: boolean, locationCode: string) {
        super(title, author, category, isAvailable)
        this.#locationCode = locationCode
    }
    getLocation() { return this.#locationCode }
    displayInfo(): string {
        const BaseInfo = super.displayInfo()
        const locationInfo = `<p> Location : ${this.getLocation()}</p>
    <button class="StyleBTN showBTN hidden" data-title =${this.getTitle()}>show more</button>
    `
        return BaseInfo + locationInfo
    }
}

const Book2 = new ReferenceBook("name2", "Author2", "Category2", false, "thirdFloor")
class Library {
    #Books: Book[] = [];
    constructor() {
        this.#Books.push(new Book("1984", "George orwell", "Political", true),
            new Book("Animal farm", " orwell", "Political", true),
            new ReferenceBook("Crime and Punishment", "Fyodor Dostoevevsky", "Crime", true, "thirdFloor"),
            new ReferenceBook("The Alchemist", "paulo Coelho", "Novel", true, "thirdFloor"))
    }
    renderBooks() {

        container.innerHTML = "";

        this.#Books.forEach((book) => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = book.displayInfo();
            const btnContainer = document.createElement("div");
            btnContainer.className = "DecorateBTN";

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "DeleteBTN";
            deleteBtn.dataset.title = book.getTitle();
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => {
                this.removeBook(book.getTitle());
            });

            const editBtn = document.createElement("button");
            editBtn.className = "StyleBTN EditBTN";
            editBtn.dataset.title = book.getTitle();
            editBtn.textContent = "Edit Status";
            editBtn.addEventListener("click", () => {
                this.toggleAvaliability(book.getTitle());
            });


            if (book instanceof ReferenceBook) {
                const showBtn = document.createElement("button");
                showBtn.className = "StyleBTN showBTN";
                showBtn.textContent = "Show More";

                const locationP = card.querySelector("p:last-of-type") as HTMLElement;
                if (locationP) locationP.classList.add("hidden");

                showBtn.addEventListener("click", () => {
                    if (locationP) locationP.classList.toggle("hidden");
                });

                btnContainer.appendChild(showBtn);
            }

            btnContainer.appendChild(deleteBtn);
            btnContainer.appendChild(editBtn);
            card.appendChild(btnContainer);

            container.appendChild(card);
        });
    }
    addBook() {
        const titleInput = document.getElementById("title") as HTMLInputElement;
        const authorInput = document.getElementById("author") as HTMLInputElement;
        const categoryInput = document.getElementById("category") as HTMLSelectElement;
        const locationInput = document.getElementById("location") as HTMLInputElement;
        const isAvailableInput = document.getElementById("availability") as HTMLInputElement;
        const title = titleInput.value;
        const author = authorInput.value;
        const category = categoryInput.value;
        const iaAvailable = isAvailableInput.checked;
        const location = locationInput.value;
        if (!title || !author || !category) {
            alert("please fill in all required fields !")
            return
        }
        const newBook = location ? new ReferenceBook(title, author, category, iaAvailable, location) : new Book(title, author, category, iaAvailable)
        const exist = this.#Books.find(book => book.getTitle().toLocaleLowerCase().trim() === newBook.getTitle().toLocaleLowerCase().trim());
        if (exist) {
            console.log(`this book( ${newBook.getTitle()} ) is already exist!`)
            alert(`this book( ${newBook.getTitle()} ) is already exist!`);
            return
        }
        this.#Books.push(newBook)
        this.renderBooks()
    }
    removeBook(Passedtitle: string) {
        this.#Books = this.#Books.filter((book) => {
            return book.getTitle() !== Passedtitle
        })
        this.renderBooks()
    }
    searchBook() {
        const SearchInput = document.querySelector(".searchInput") as HTMLInputElement
        const SearchedValue = SearchInput.value.toLocaleLowerCase().trim()
        const OriginalBooks = [...this.#Books]
        this.#Books = this.#Books.filter(book => {
            return book.getTitle().toLocaleLowerCase().includes(SearchedValue) || book.getAuthor().toLocaleLowerCase().includes(SearchedValue)
        })
        this.renderBooks()
        this.#Books = OriginalBooks
    }
    filterByCategory() {

        const SeletedOption = CategorySelect.value.toLowerCase().trim()
        if (SeletedOption === "All") {
            this.renderBooks()
            return;
        }
        const originalBooks = [...this.#Books]
        this.#Books = this.#Books.filter(book => {
            return book.getCategory().toLocaleLowerCase().trim() === SeletedOption
        }
        );
        this.renderBooks()
        this.#Books = originalBooks
    }
    toggleAvaliability(title: string) {
        const book = this.#Books.find(b =>
            b.getTitle() === title);
        if (book) {
            book.setAvailability(!book.getAvailability())
        }
        this.renderBooks()
    }
}

const myLibrary = new Library
myLibrary.renderBooks()
AddForm.addEventListener("submit", (event) => {
    event.preventDefault()
    myLibrary.addBook()
})
SearchForm.addEventListener("submit", (event) => {
    event.preventDefault()
    myLibrary.searchBook()
})
CategorySelect.addEventListener("change", () => {
    myLibrary.filterByCategory()
})