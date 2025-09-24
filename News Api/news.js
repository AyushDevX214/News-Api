document.getElementById("searchBtn").addEventListener("click", function () {
    let category = document.getElementById("category").value;

    fetch(`https://inshorts.deta.dev/news?category=${category}`)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            let articles = data.data;
            let output = "";

            if (!articles || articles.length === 0) {
                output = "<p>No news found for this category.</p>";
            } else {
                articles.forEach((article, index) => {
                    if (index < 5) { // show only first 5 news
                        output += `
                            <div style="margin-bottom:20px; border:1px solid #ccc; padding:10px; border-radius:5px;">
                                <h3>${article.title}</h3>
                                <p>${article.content || "No description available"}</p>
                                <p><b>Author:</b> ${article.author || "Unknown"}</p>
                                <img src="${article.imageUrl || ""}" width="300"/>
                                <br>
                                <a href="${article.readMoreUrl || "#"}" target="_blank">Read more</a>
                            </div>
                        `;
                    }
                });
            }

            document.getElementById("newsContainer").innerHTML = output;
        })
        .catch((error) => {
            console.error("Error fetching news:", error);
            document.getElementById("newsContainer").innerHTML = "<p>Something went wrong!</p>";
        });
});
