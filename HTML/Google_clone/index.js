const input = document.getElementById("searchInput");

function searchGoogle() {

    const query = input.value.trim();

    if (query !== "") {

        window.location.href =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query);

    }

}

function lucky() {

    const query = input.value.trim();

    if (query !== "") {

        window.location.href =
            "https://www.google.com/search?btnI=I&q=" +
            encodeURIComponent(query);

    }

}

input.addEventListener("keypress", function(event){

    if(event.key==="Enter"){

        searchGoogle();

    }

});