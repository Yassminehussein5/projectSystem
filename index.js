
        let products = [];

        const productNameInput = document.getElementById("productName");
        const productCategoryInput = document.getElementById("productCategory");
        const searchBarInput = document.getElementById("searchBar");
        const productTableBody = document.querySelector("#productTable tbody");
        const addBtn = document.getElementById("addBtn");
        const searchBtn = document.getElementById("searchBtn");
        const resetBtn = document.getElementById("resetBtn");

        // Add product handler
        addBtn.addEventListener("click", () => {
            const name = productNameInput.value.trim();
            const category = productCategoryInput.value.trim();

            if (!name || !category) {
                alert("Please enter both product name and category.");
                return;
            }
            if (
                products.some(
                    (p) => p.name.toLowerCase() === name.toLowerCase()
                )
            ) {
                alert("Duplicate product! Product name must be unique.");
                return;
            }

            products.push({ name, category });
            renderTable(products);
            clearInputs();
        });

        // Search handler
        searchBtn.addEventListener("click", () => {
            const searchTerm = searchBarInput.value.trim().toLowerCase();
            if (!searchTerm) {
                alert("Please enter a search term.");
                return;
            }
            const filtered = products.filter(
                (p) =>
                    p.name.toLowerCase().includes(searchTerm) ||
                    p.category.toLowerCase().includes(searchTerm)
            );
            if (filtered.length === 0) {
                alert("No products found matching your search.");
            }
            renderTable(filtered);
        });

        // Reset handler
        resetBtn.addEventListener("click", () => {
            searchBarInput.value = "";
            renderTable(products);
        });

        // Render product table rows
        function renderTable(list) {
            productTableBody.innerHTML = "";

            list.forEach((product, idx) => {
                const tr = document.createElement("tr");

                const tdIndex = document.createElement("td");
                tdIndex.textContent = idx + 1;

                const tdName = document.createElement("td");
                tdName.textContent = product.name;

                const tdCategory = document.createElement("td");
                tdCategory.textContent = product.category;

                const tdActions = document.createElement("td");

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.addEventListener("click", () => {
                    const originalIndex = products.findIndex(
                        (p) => p.name === product.name && p.category === product.category
                    );
                    if (originalIndex > -1) {
                        products.splice(originalIndex, 1);
                        renderTable(products);
                    }
                });

                const editBtn = document.createElement("button");
                editBtn.textContent = "Edit";

                if (product.name.toLowerCase() === "zara") {
                    editBtn.disabled = true;
                    editBtn.classList.add("disabled");
                }

                editBtn.addEventListener("click", () => {
                    const newName = prompt("Edit Product Name:", product.name);
                    if (!newName) return;
                    if (
                        products.some(
                            (p, i) =>
                                p.name.toLowerCase() === newName.toLowerCase() && p !== product
                        )
                    ) {
                        alert("Another product with this name already exists.");
                        return;
                    }
                    const newCategory = prompt("Edit Category:", product.category);
                    if (!newCategory) return;

                    // Update original product in main products array
                    const originalIndex = products.findIndex(
                        (p) => p.name === product.name && p.category === product.category
                    );
                    if (originalIndex > -1) {
                        products[originalIndex] = { name: newName, category: newCategory };
                        renderTable(products);
                    }
                });

                tdActions.appendChild(deleteBtn);
                tdActions.appendChild(editBtn);

                tr.appendChild(tdIndex);
                tr.appendChild(tdName);
                tr.appendChild(tdCategory);
                tr.appendChild(tdActions);

                productTableBody.appendChild(tr);
            });
        }

        // Clear inputs
        function clearInputs() {
            productNameInput.value = "";
            productCategoryInput.value = "";
            searchBarInput.value = "";
        }

        // Initial render
        renderTable(products);
    