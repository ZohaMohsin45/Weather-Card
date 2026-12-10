
let weather = prompt(
    "Welcome to Four Seasons! 🌸\n\n" +
    "Choose a Season:\n\n" +
    "1) Summer ☀️\n" +
    "2) Winter ❄️\n" +
    "3) Autumn 🍂\n" +
    "4) Spring 🌸\n\n" +
    "Type: Season Name"
);

let title = "";
let description = "";
let image = "";
let background = "";
let color = "";
let tag = "";
let emoji = "";

if (weather !== null) {
    weather = weather.trim().toLowerCase();
}

if (weather === "winter") {

    title = "Winter Season";
    description = "Experience the beauty of cold days, snowy mountains and cozy winter evenings.";
    image = "https://images.unsplash.com/photo-1418985991508-e47386d96a71";
    background = image;
    color = "#dceeff";
    tag = "Cold & Cozy Days";
    emoji = "❄️";

}

else if (weather === "summer") {

    title = "Summer Season";
    description = "Enjoy the golden sunshine, beautiful beaches and bright summer days.";
    image = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
    background = image;
    color = "#fff0c2";
    tag = "Sunny & Bright Days";
    emoji = "☀️";

}

else if (weather === "autumn") {

    title = "Autumn Season";
    description = "Enjoy the golden leaves, cool breeze and the magical colours of autumn.";
    image = "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8";
    background = image;
    color = "#f8dfc4";
    tag = "Golden Nature";
    emoji = "🍂";

}

else if (weather === "spring") {

    title = "Spring Season";
    description = "Welcome the colourful flowers, fresh air and beautiful blooming nature.";
    image = "https://images.unsplash.com/photo-1490750967868-88aa4486c946";
    background = image;
    color = "#e2f5df";
    tag = "Fresh & Blooming";
    emoji = "🌸";

}

if (weather !== null && weather !== "") {

    if (image !== "") {

        document.write(`
            <div class="main" style="--season-bg: url('${background}')">

                <div class="season-card">

                    <img src="${image}" alt="${title}">

                    <div class="card-content">

                        <span class="season-label" style="background: ${color}">
                            ${weather.toUpperCase()}
                        </span>

                        <h1>${title} ${emoji}</h1>

                        <p>${description}</p>

                    </div>

                    <div class="card-footer">
                        <span>${tag}</span>
                        <span>${emoji}</span>
                    </div>

                </div>

            </div>
        `);

    }

    else {

        document.write(`
            <div class="main" style="--season-bg: url('${background}')">
                <div class="season-card">
                    <div class="card-content">
                        <h1>Invalid Season! ❌</h1>
                        <p>Please enter Summer, Winter, Autumn or Spring.</p>
                    </div>
                </div>
            </div>
        `);

    }

}

else {
    document.write("<h2 style='text-align:center; margin-top:100px;'>Please enter a season name!</h2>");
}
