var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Book_title, _Book_author, _Book_category, _Book_isAvailable, _ReferenceBook_locationCode, _Library_Books;
const AddForm = document.querySelector(".AddForm");
const SearchForm = document.querySelector(".SearchForm");
const container = document.querySelector(".container");
const CategorySelect = document.querySelector(".categoryselect");
class Book {
    constructor(title, author, category, isAvailable) {
        _Book_title.set(this, void 0);
        _Book_author.set(this, void 0);
        _Book_category.set(this, void 0);
        _Book_isAvailable.set(this, true);
        __classPrivateFieldSet(this, _Book_title, title, "f");
        __classPrivateFieldSet(this, _Book_author, author, "f");
        __classPrivateFieldSet(this, _Book_category, category, "f");
        __classPrivateFieldSet(this, _Book_isAvailable, isAvailable, "f");
    }
    getTitle() {
        return __classPrivateFieldGet(this, _Book_title, "f");
    }
    getAuthor() { return __classPrivateFieldGet(this, _Book_author, "f"); }
    getCategory() { return __classPrivateFieldGet(this, _Book_category, "f"); }
    setAvailability(value) { __classPrivateFieldSet(this, _Book_isAvailable, value, "f"); }
    getAvailability() { return __classPrivateFieldGet(this, _Book_isAvailable, "f"); }
    displayInfo() {
        return (`
                <h1>${this.getTitle()}</h1>
                <p>${this.getAuthor()}</p>
                <p>${this.getCategory()}</p>
                <p>${this.getAvailability() ? "this book is available" : "this book is not available"}</p>`);
    }
}
_Book_title = new WeakMap(), _Book_author = new WeakMap(), _Book_category = new WeakMap(), _Book_isAvailable = new WeakMap();
const Book1 = new Book("name", "Author", "Category", true);
class ReferenceBook extends Book {
    constructor(title, author, category, isAvailable, locationCode) {
        super(title, author, category, isAvailable);
        _ReferenceBook_locationCode.set(this, void 0);
        __classPrivateFieldSet(this, _ReferenceBook_locationCode, locationCode, "f");
    }
    getLocation() { return __classPrivateFieldGet(this, _ReferenceBook_locationCode, "f"); }
    displayInfo() {
        const BaseInfo = super.displayInfo();
        const locationInfo = `<p> Location : ${this.getLocation()}</p>
    <button class="StyleBTN showBTN hidden" data-title =${this.getTitle()}>show more</button>
    `;
        return BaseInfo + locationInfo;
    }
}
_ReferenceBook_locationCode = new WeakMap();
const Book2 = new ReferenceBook("name2", "Author2", "Category2", false, "thirdFloor");
class Library {
    constructor() {
        _Library_Books.set(this, []);
        __classPrivateFieldGet(this, _Library_Books, "f").push(new Book("1984", "George orwell", "Political", true), new Book("Animal farm", " orwell", "Political", true), new ReferenceBook("Crime and Punishment", "Fyodor Dostoevevsky", "Crime", true, "thirdFloor"), new ReferenceBook("The Alchemist", "paulo Coelho", "Novel", true, "thirdFloor"));
    }
    renderBooks() {
        container.innerHTML = "";
        __classPrivateFieldGet(this, _Library_Books, "f").forEach((book) => {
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
                const locationP = card.querySelector("p:last-of-type");
                if (locationP)
                    locationP.classList.add("hidden");
                showBtn.addEventListener("click", () => {
                    if (locationP)
                        locationP.classList.toggle("hidden");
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
        const titleInput = document.getElementById("title");
        const authorInput = document.getElementById("author");
        const categoryInput = document.getElementById("category");
        const locationInput = document.getElementById("location");
        const isAvailableInput = document.getElementById("availability");
        const title = titleInput.value;
        const author = authorInput.value;
        const category = categoryInput.value;
        const iaAvailable = isAvailableInput.checked;
        const location = locationInput.value;
        if (!title || !author || !category) {
            alert("please fill in all required fields !");
            return;
        }
        const newBook = location ? new ReferenceBook(title, author, category, iaAvailable, location) : new Book(title, author, category, iaAvailable);
        const exist = __classPrivateFieldGet(this, _Library_Books, "f").find(book => book.getTitle().toLocaleLowerCase().trim() === newBook.getTitle().toLocaleLowerCase().trim());
        if (exist) {
            console.log(`this book( ${newBook.getTitle()} ) is already exist!`);
            alert(`this book( ${newBook.getTitle()} ) is already exist!`);
            return;
        }
        __classPrivateFieldGet(this, _Library_Books, "f").push(newBook);
        this.renderBooks();
    }
    removeBook(Passedtitle) {
        __classPrivateFieldSet(this, _Library_Books, __classPrivateFieldGet(this, _Library_Books, "f").filter((book) => {
            return book.getTitle() !== Passedtitle;
        }), "f");
        this.renderBooks();
    }
    searchBook() {
        const SearchInput = document.querySelector(".searchInput");
        const SearchedValue = SearchInput.value.toLocaleLowerCase().trim();
        const OriginalBooks = [...__classPrivateFieldGet(this, _Library_Books, "f")];
        __classPrivateFieldSet(this, _Library_Books, __classPrivateFieldGet(this, _Library_Books, "f").filter(book => {
            return book.getTitle().toLocaleLowerCase().includes(SearchedValue) || book.getAuthor().toLocaleLowerCase().includes(SearchedValue);
        }), "f");
        this.renderBooks();
        __classPrivateFieldSet(this, _Library_Books, OriginalBooks, "f");
    }
    filterByCategory() {
        const SeletedOption = CategorySelect.value.toLowerCase().trim();
        if (SeletedOption === "All") {
            this.renderBooks();
            return;
        }
        const originalBooks = [...__classPrivateFieldGet(this, _Library_Books, "f")];
        __classPrivateFieldSet(this, _Library_Books, __classPrivateFieldGet(this, _Library_Books, "f").filter(book => {
            return book.getCategory().toLocaleLowerCase().trim() === SeletedOption;
        }), "f");
        this.renderBooks();
        __classPrivateFieldSet(this, _Library_Books, originalBooks, "f");
    }
    toggleAvaliability(title) {
        const book = __classPrivateFieldGet(this, _Library_Books, "f").find(b => b.getTitle() === title);
        if (book) {
            book.setAvailability(!book.getAvailability());
        }
        this.renderBooks();
    }
}
_Library_Books = new WeakMap();
const myLibrary = new Library;
myLibrary.renderBooks();
AddForm.addEventListener("submit", (event) => {
    event.preventDefault();
    myLibrary.addBook();
});
SearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    myLibrary.searchBook();
});
CategorySelect.addEventListener("change", () => {
    myLibrary.filterByCategory();
});
export {};
//# sourceMappingURL=main.js.map