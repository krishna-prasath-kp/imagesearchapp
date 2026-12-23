const accesskey = "c3xr-m07ZXTO7jIF8uF31VUTCIWisw7rjvF2crDd3uE";

const formel = document.querySelector("form");
const inputel = document.getElementById("search-input");
const searchresults = document.querySelector(".search-results");
const showmore = document.getElementById("show-more-button");

let inputdata = "";
let page = 1;

async function searchimage() {
    inputdata = inputel.value;

    if (inputdata === "") {
        return;
    }

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputdata}&client_id=${accesskey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (page === 1) {
            searchresults.innerHTML = "";
        }

        const results = data.results;

        results.forEach((result) => {
            const imagewrapper = document.createElement("div");
            imagewrapper.classList.add("search-result");

            const image = document.createElement("img");
            image.src = result.urls.small;
            image.alt = result.alt_description || "Unsplash Image";

            const imagelink = document.createElement("a");
            imagelink.href = result.links.html;
            imagelink.target = "_blank";
            imagelink.textContent =
                result.alt_description || "View Image";

            imagewrapper.appendChild(image);
            imagewrapper.appendChild(imagelink);

            searchresults.appendChild(imagewrapper);
        });

        page++;

        if (results.length > 0) {
            showmore.style.display = "block";
        }
    } catch (error) {
        console.error("Error:", error);
        searchresults.innerHTML =
            "<p>Failed to load images. Check your API key.</p>";
    }
}

formel.addEventListener("submit", (event) => {
    event.preventDefault();
    page = 1;
    searchimage();
});

showmore.addEventListener("click", () => {
    searchimage();
});
/*const accesskey="c3xr-m07ZXTO7jIF8uF31VUTCIWisw7rjvF2crDd3uE"

const formel=document.querySelector("form")
const inputel=document.getElementById("search-input")
const searchresults=document.querySelector(".seach-results")
const showmore=document.getElementById("show-more-button")

let inputdata=""
let page=1;

async function searchimage() {
    inputdata=inputel.ariaValueMax;
    const url=`https://api.unsplash.com/search/photos?pages=${page}&query=${inputdata}&client_id=${accesskey}`
       
    const response = await fetch(url)
    const data = await respone.json()

    const results =data.results

    if(page==1){
        searchresults.innerHTML=""
    }

    results.map((results) =>{
        const imagewrapper = document.createElement('div')
        imagewrapper.classList.add("search-result")
        const image=document.createElement('img')
        image.src=result.urls.small
        image.alt=result.alt_description
        const imagelink = document.createElement('a')
        imagelink.href=result.links.html 
        imagelink.target="_blank"
        imagelink.textContent=result.alt_description

        imagewrapper.appendChild(image)
        imagewrapper.appendChild(imagelink)
        searchresults.appendChild(imagewrapper)



    });


    page++
    if(page>1){
        showmore.style.display="block"
    }

    formel.addEventListener("submit",(event) =>{
        event.preventDefault()
        page=1;
        searchimage()
    })

    showmore.addEventListener("click",()=>{
        searchimage()
    })

}*/
